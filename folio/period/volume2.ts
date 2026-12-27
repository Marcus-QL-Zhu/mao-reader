import type {Book} from './format'
export const volume2:Book={
 'v2-01':{title:'救亡会这一天|A day’s pay or a meeting|集会に出る日の家計',
  prompt:'七月二十三日。街上开救亡会，家里正等着这一天的进项。替三户人家各算一算。再照第五项办法，动一动工钱、地租或利息。|23 July. A meeting to rally resistance is being held in town. Three families are counting on today’s pay. Try giving up a day’s work, then apply one of the measures in point five.|七月二十三日、町では抗日救国の集会がある。三軒とも今日の稼ぎがあてだ。仕事を休んだ日の勘定をつけ、第五項に沿って賃金、小作料、利息を動かしてみよう。',
  model:true,
  board:{kind:'household'}},
 'v2-03':{title:'散会以后|After the meeting|散会のあと',
  prompt:'救济粮明早就发。你抄名册的时候看出，老同事漏写了一户。现在还在开会。换个场合把话讲出去，到明早发粮的时候再查。|Relief grain goes out tomorrow morning. Copying the list, you find an old colleague has left out a family. The meeting is still in session. Try speaking up at different times and check the list in the morning.|救済米は明朝配る。名簿を写すと、古い仲間が一戸書き落としていた。会議はまだ続いている。いつ誰に伝えるかを選んで、翌朝の名簿を確かめる。',
  model:true,
  more:[
   [4,'会后乱说|Talk after the meeting|会議のあとの陰口','开会不说']
  ],
  board:{kind:'relay',
   heading:'今晚的名册|Tonight’s roll|今夜の名簿',
   message:'尚有一家未登。|One household missing.|一戸が載っていない。',
   people:['编名册的同事|Keeper of the roll|名簿を作った仲間','同桌的熟人|A friend at your table|同席の知人','主持会务的人|Chair|議長'],
   follow:'明早开仓|Open the storehouse|翌朝、倉を開ける',
   channels:[
    ['在会上说|In session|会議で言う',7,'三个人都在，名册也在。|All three are present, and so is the roll.|三人ともいて、名簿も手元にある。','当场还有核对的工夫。那一户能否领到，须经查实。|There is still time to check. The family’s claim needs verifying.|その場で調べる時間があった。支給されるかは確認次第だ。'],
    ['散会后只跟熟人说|Tell only a friend after the meeting|散会後、同席の知人にだけ話す',2,'熟人也说漏了一家。写名册的人已走了。|Your friend agrees. The clerk has gone home.|知人も漏れに気づいていた。書いた本人は帰った。','设无人转告。两个人都晓得错了，仓前照读的还是旧册。|Suppose neither passes it on. Two people know, but the old list is read at the door.|二人とも伝えなかったとする。二人が知っていても、倉の前で読み上げるのは元の名簿だ。'],
    ['顾情面不提|Spare a colleague|顔を立てて黙る',0,'老同事不至于当众难堪。|An old colleague is spared embarrassment.|古い仲間は恥をかかずにすむ。','同事连补写的机会也没有。被漏掉的一家得自己跑来说明。读到本文第八种，记着这家人。|Your colleague loses the chance to correct it. The family must come and argue its own case. Keep them in mind at the eighth example.|仲間は直す機会を失う。漏れた家の人がわざわざ申し出に来る。この一家を思い浮かべて第八の例を読む。']
   ]}},
 'v2-10':{title:'同一个词，两国的责任|One word, different obligations|同じ言葉、二つの国での責任',
  prompt:'两个国家的共产党人都讲国际主义。把笔记从战场翻到本国，看看作者主张他们各自做什么。|Communists in both countries invoked internationalism. Compare the direction of each army’s march with the duties Mao assigned at home.|両国の共産党員がともに国際主義を唱えた。軍隊の向かう先と、毛がそれぞれの国の党員に求めた行動を読み比べる。',
  model:true,
  board:{kind:'pairing',
   heading:'国际主义|Internationalism|国際主義',
   sides:['中国 · 被侵略的一方|China · under invasion|中国　侵略を受ける側','日本 · 发动侵略的一方|Japan · invading power|日本　侵略する側'],
   lenses:[
    ['战争的方向|Invasion|戦争の方向','一九三八年，日本军队在中国作战。中国各地的人逃难、抵抗。|In 1938 Japanese forces are fighting in China. People flee or resist in towns and villages across China.|一九三八年、日本軍は中国で戦っている。中国各地で人々は逃れ、あるいは抵抗していた。','下令进攻的是本国政府，开去中国的是本国军队。|Your own government orders the advance. Your own country’s troops go to China.|中国に進攻するのは自国の軍隊で、命じるのも自国の政府だ。','把“本国”二字换一面看，赞成本国政府作战，意思恰好相反。|Change the country meant by “our own” and support for its war effort changes meaning.|「自国」が指す国を入れ替えると、自国の戦争を支持することの意味が逆になる。'],
    ['作者的主张|Mao’s argument|著者の主張','为本国抵抗侵略，作者说这就尽了国际主义的责任。|Mao argues that defending China against invasion fulfils an international duty.|中国を侵略から守ることで国際主義の責任を果たすと説く。','作者希望日本共产党人反对本国的侵略，使这场战争归于失败。|He wants Japanese Communists to oppose their own country’s invasion and work for its defeat.|日本の共産党員には、自国の侵略戦争に反対し、それを敗北に導くことを求める。','去年纲领里还提到朝鲜和日本的工农。作者把日本军队和日本人民分开写了。|Last year’s programme also named workers and peasants in Korea and Japan. Mao distinguishes Japan’s army from its people.|前年の綱領には朝鮮と日本の労働者や農民も出てくる。日本軍と日本の人々を書き分けている。']
   ]}},
 'v2-11':{title:'一纸公文的去处|Where the file goes next|国民党の承認が要るのはどちらか',
  prompt:'一九三八年，国共两党正在合作。桌上有两件公事。你管发文，试一试一律送批，或由本方径办，看看各耽误了什么。|In 1938 the Kuomintang and the Communists are cooperating. Two files await dispatch. Try sending each for prior approval, then try acting independently.|一九三八年、国共両党は合作中だ。発送する文書が二通ある。両方とも事前承認に回す場合と、自分たちで処理する場合を試す。',
  model:true,
  board:{kind:'contact',
   heading:'两件公事|Two files|二件の公務',
   face:'pass',
   names:['更改正式番号|Change a designation|部隊の正式な呼び名を変更','召集边区议会|Convene an assembly|辺区議会の招集'],
   business:['先送国民党批准|Seek KMT approval|国民党の承認を待つ','本方径办|Act independently|独自に処理'],
   rows:[
    [
     ['先报|Request first|先に上申','从三个师的番号改成三个军的番号，要别家也照此承认。作者把这件列入先报后办。|Changing the official designation from three divisions to three corps needs recognition from the other side. Mao would seek approval first.|三個師団を三個軍に格上げして呼び名を変える。毛はこの場合、国民党の同意を先に得るべきだと述べた。'],
     ['两本名册|Two rolls|名簿が二通り','本方公文改了，另一方还照旧名册办事。改番号的目的达不到。|Your copy changes. The other office may still use its old list. The new designation has no common force.|こちらの公文書だけを直しても、相手は元の名簿を使い続けるかもしれない。部隊の呼び名がそろわない。']
    ],
    [
     ['等批|Pending|決裁待ち','照文中的估计，国民党眼下不会同意。议会要等到哪一天，也就说不准了。|In Mao’s view the Kuomintang would withhold consent for now. The assembly could wait indefinitely.|著者の見立てでは国民党はいま同意しない。いつ議会が開けるかも決まらない。'],
     ['暂不报|No report for now|当面は報告せず','召集议会，作者主张本方办，暂不报。这一条讲边区眼前的事，另有妨碍大局的事，他又主张缓办。|Mao would convene the assembly without reporting for the time being. Elsewhere in the same paragraph he would defer actions that might endanger the alliance.|議会は独自に招集し、当面報告しないという。一方で、大局を損なう事柄なら見送るとも同じ段落に書く。']
    ]
   ]}},
 'v2-06':{title:'上海和太原失守以后|After Taiyuan and Shanghai fell|太原と上海の陥落後',
  prompt:'一九三七年十一月，给读报人挂一张图。把八日和十二日的消息先后标上。再换看民众运动一层，分清城里已经发生的事和作者正争取的事。|November 1937. Put up a map for a newspaper reading group. Enter the dispatches of the 8th and 12th in order. Change layers to compare events in the cities with what Mao wants civilians to be able to do.|一九三七年十一月、新聞を読む会に地図を掲げる。八日と十二日の知らせを順に記し、民衆運動の図に替える。都市で起きたことと著者の求めることを区別する。',
  references:[
   ['太原抗战大事记|Chronology of resistance in Taiyuan|太原抗戦年表','https://m.krzzjn.com/show-1146-59401.html'],
   ['《上海通志》|Shanghai gazetteer|『上海通志』','https://www.shanghai.gov.cn/shanghai/newshanghai/%E4%B8%8A%E6%B5%B7%E9%80%9A%E5%BF%97.pdf#page=32']
  ],
  more:[
   [11,'统制政策|Restrictions|統制政策','对民众的统制政策'],
   [15,'已有的进展|Progress so far|その時点の進展','民众运动开展了一步']
  ],
  board:{kind:'survey',
   national:true,
   heading:'十一月的两城|Two cities in November|十一月の二つの都市',
   box:[117.1,34.55,16],
   towns:[
    ['taiyuan',14,12],
    ['shanghai',-18,-15]
   ],
   steps:['11 月 8 日|8 Nov|11月8日','11 月 12 日|12 Nov|11月12日'],
   layers:['战报|War news|戦報','动员主张|Proposed mobilization|動員の提案'],
   sheets:[
    [
     [
      ['japan','-'],
      '太原已失。上海的十二日电尚未到。|Taiyuan has fallen. No dispatch of the 12th from Shanghai yet.|太原陥落。上海からの十二日の電報はまだない。',
      '守太原的傅作义部等突围，日军占了山西省城。上海还在打。两地的消息不可写成同一天。|Fu Zuoyi’s defenders broke out of Taiyuan. Japanese forces took the provincial capital of Shanxi. Fighting continued in Shanghai.|太原の傅作義らの守備隊は包囲を脱し、日本軍が山西省の省都を占領した。上海ではまだ戦闘が続いていた。'
     ],
     [
      ['-','-'],
      '八日还读不到十二日的报告。|Mao’s report has yet to be delivered.|毛沢東の報告はまだ先だ。',
      '手头有城防消息，还不能拿四天后的报告来代替乡间的来信。把日期拨到十二日。|You have news from the city. A report four days in the future cannot stand in for letters from the countryside. Advance to the 12th.|市街の戦況は届いた。四日後の報告を農村からの便りの代わりにはできない。十二日へ進めよう。'
     ]
    ],
    [
     [
      ['japan','japan'],
      '日军占太原、上海华界。租界另计。|Japan holds Taiyuan and Chinese-administered Shanghai. The concessions are separate.|日本軍が太原と上海の中国側管轄地を占領。租界は別。',
      '十二日上海华界沦陷，租界成了“孤岛”。这两枚菱形只记城里失守，四围各县的情形要另查。|On the 12th the Chinese districts of Shanghai fell. The foreign concessions became an isolated enclave. The two diamonds say nothing about the surrounding counties.|十二日に上海の中国側管轄地が陥落し、租界は「孤島」となった。二つのひし形は市街だけを示す。周囲の県は別に調べる必要がある。'
     ],
     [
      ['japan','japan'],
      '蓝菱形仍标两城。红栏所说的事不限于两城。|Blue diamonds still mark the two cities. The proposal in red reaches beyond them.|青い菱形は両都市。赤い欄の提案は両都市に限らない。',
      '毛泽东在十二日的报告中说，城池相继失守，专靠政府和军队难以为继。地方民众虽有行动，仍受统制。红栏列的是他要求改变的事，地图的蓝记号只说占城。|On the 12th Mao argued that the loss of cities exposed the limits of relying on government and army alone. People were mobilising under restrictions. Red marks his proposal. Blue marks cities under occupation.|十二日の報告で毛は、都市の相次ぐ陥落に政府と軍だけに頼る抗戦の限界を見た。住民の活動にはなお制約があった。赤は毛の提案で、青は都市の占領を表す。'
     ]
    ]
   ]}},
 'v2-08':{title:'队伍开走的那一天|The day the troops moved on|部隊が村を離れた日',
  prompt:'你在编一张敌后形势图。铁路边有日军据点，河西村里昨夜住过一支抗日部队。把部队的记号撤掉，换看三份不同的续报，决定河西该不该上色。|You are compiling a map behind Japanese lines. There is a Japanese post by the railway. A resistance unit spent the night west of the river. Remove its marker and try three alternative reports before shading the west bank.|日本軍の後方の情勢図を作る。鉄道沿いに日本軍の拠点があり、西岸の村には抗日部隊が一泊した。部隊の印を外し、続報を三通りに替えて、西岸を塗れるか試す。',
  model:true,
  more:[
   [60,'三种地区|Three kinds of territory|三つの地域','双方争夺的中间地带']
  ],
  board:{kind:'village'}},
 'v2-12':{sourceExample:true,title:'同省的两块地盘|Two centres of power in Hunan|一省に並び立つ二つの勢力',
  prompt:'文中说，湖南的谭延闿当了省长，还要兼督军掌兵。编者另据湖南北伐史料，取长沙、衡阳作例。在六月、七月之间切换，再对看两地谁驻军、谁发号令。|Mao recalls how Tan Yankai in Hunan insisted on military command as well as the civil governorship. To illustrate this, the editors draw on accounts of the Northern Expedition in Hunan. Compare the garrisons and chains of command in Changsha and Hengyang in June and July 1926.|湖南で省長と督軍の兼任を望んだ譚延闓の話が本文に出てくる。ここでは別に湖南の北伐史料を使う。一九二六年六月と七月を切り替え、長沙と衡陽の駐屯軍と命令系統を見比べる。',
  more:[[14,'谭延闿要兼督军|Why Tan wanted military command too|譚延闓と督軍の兼任','谭延闿']],
  references:[
   ['湖南省政府 · 湖南与北伐|Hunan provincial history · Northern Expedition|湖南省政府・湖南と北伐','https://www.hunan.gov.cn/topic/fdbnlqhxzc/hxcbns/202106/t20210616_19553094.html']
  ],
  board:{kind:'survey',
   heading:'湘江两城|On the Xiang River|湘江の二都市',
   box:[112.8,27.55,4.3],
   towns:[
    ['changsha',-13,11],
    ['hengyang',14,-7]
   ],
   steps:['省名|Province|省名','六月初|Early June|六月初め','七月中旬|Mid-July|七月中旬'],
   layers:['驻军|Troops|駐留軍','号令所出|Authority|命令の出所'],
   sheets:[
    [
     [
      ['-','-'],
      '长沙、衡阳都在湖南。|Both towns are in Hunan.|両市とも湖南省。',
      '从长沙往南走，省名一直未换。若据此说沿途军队听一个人的号令，须看六月的驻军。|Travel south from Changsha without leaving Hunan. To tell whether the soldiers along the way answer to one commander, check the June garrisons.|長沙から南へ行っても省名は同じ。沿道の兵が一人の指揮下にあるか、六月の駐留軍を見よう。'
     ],
     [
      ['-','-'],
      '省名一处，发令的人待查。|One province. Command unverified.|省は一つ。指揮系統は未確認。',
      '两地相隔不远，湖南二字只管说明在什么地方，不能据以认定省城的命令到了衡阳一定照办。|The name Hunan locates both towns. It cannot guarantee that an order from the provincial capital will be obeyed in Hengyang.|湖南という名で位置はわかる。省都の命令が衡陽で通る保証はない。'
     ]
    ],
    [
     [
      ['wu','tang'],
      '长沙 · 叶开鑫　衡阳 · 唐生智|Changsha · Ye Kaixin / Hengyang · Tang Shengzhi|長沙・葉開鑫　衡陽・唐生智',
      '吴佩孚支持叶开鑫攻长沙，唐生智退守衡阳。两支地方军同用赭色，湘江中间不画一条猜出来的界。|Wu Peifu backed Ye’s move on Changsha. Tang fell back on Hengyang. Both regional armies are in ochre. We lack a firm line between them.|呉佩孚が葉開鑫の長沙攻撃を支援し、唐生智が衡陽に退いた。地方軍はともに黄土色。間の境界線は確認できない。'
     ],
     [
      ['wu','republic'],
      '叶有吴佩孚作后援，唐受广州任命。|Wu backs Ye. Tang takes a Guangzhou appointment.|葉は呉の支援を受け、唐は広州から任命を受けた。',
      '六月二日，唐生智在衡阳就任国民革命军第八军军长。他带的仍是湘军，却另有了广州政府的名义。两层合看，同一处能有两种颜色。|On 2 June Tang became commander of the National Revolutionary Army’s Eighth Army in Hengyang. His Hunan troops now also served under a Guangzhou commission. The layers record two affiliations.|六月二日、唐は衡陽で国民革命軍第八軍軍長に就任した。率いる湘軍に広州政府の任命が重なった。同じ地点でも図によって色が違う。'
     ]
    ],
    [
     [
      ['tang','tang'],
      '北伐军进长沙，叶部退出。|Expedition forces enter Changsha. Ye withdraws.|北伐軍が長沙に入り、葉の軍が退く。',
      '唐部随北伐推进，军队的归属、行止变了，湖南的省名照旧。图标只取唐部这一线，不列同行各军。|Tang’s forces advanced with the expedition. Their position and allegiance shifted while the provincial name endured. This layer follows only Tang’s contingent.|唐の部隊は北伐とともに進み、位置も所属も変わった。省名は同じだ。この図では唐の系統だけをたどる。'
     ],
     [
      ['republic','republic'],
      '国民革命军北进。|The National Revolutionary Army moves north.|国民革命軍が北上。',
      '七月中旬，长沙已开欢迎北伐军的大会。省名照旧，调兵发令的人已换。再看一九三八年讲的军事问题，单凭省名认权力的归属，是要认错的。|By mid-July Changsha was welcoming the Northern Expedition. The province kept its name but command changed hands. A provincial boundary alone tells us little about the power Mao discussed in 1938.|七月半ば、長沙では北伐軍の歓迎大会が開かれた。省名は同じでも指揮する者は変わった。一九三八年の軍事をめぐる議論に戻ると、省名だけで権力のありかを決める危うさがわかる。'
     ]
    ]
   ],
   map:['jun26','wu']}},
 'v2-14':{title:'纪念会散场|The week after the rally|記念集会が終わったら',
  prompt:'五四纪念会散了。你到延安来求学，替自己排三天日程。日记上，去过哪里都记着。再看看同工人、同农民，究竟一道办过哪件事。|You came to Yan’an to study. After the May Fourth rally, plan three days. The diary shows where you went. What did you actually do with workers and with farmers?|延安へ学びに来たあなたは、五四記念集会のあと三日分の予定を組む。日記には訪問先が残る。労働者や農民と一緒に何をしたかも確かめよう。',
  model:true,
  board:{kind:'diary',
   heading:'下星期的日记|Next week’s diary|来週の日記',
   days:[
    [
     '星期一 · 学校|Monday · school|月曜・学校',
     [
      ['听讲|Attend a lecture|講義を聴く','笔记满满一页，记下抗战的道理。|A full page on the case for resistance.|抗戦の理由でノートが一頁埋まった。',0],
      ['和工友编识字帖|Write a primer with workers|働く仲間と字の手本作り','工友把账上常见的字挑出来，你照着抄好。|Workers pick common words from their pay slips. You copy them out.|働く仲間が賃金帳からよく出る字を拾い、あなたが清書した。',1]
     ]
    ],
    [
     '星期三 · 工场|Wednesday · workshop|水曜・作業場',
     [
      ['看一看就走|Visit briefly|見学だけ','记下做工的地方。换班的人还没来。|You sketch the workshop and leave before the next shift.|仕事場を描き、交替の人が来る前に帰った。',0],
      ['留下同编墙报|Edit a wall newspaper|一緒に壁新聞を作る','一个工人念出稿子，大家把听不懂的几处改了。|A worker reads the copy aloud. Together you revise what is hard to follow.|一人が原稿を読み上げ、わかりにくい所を一緒に直した。',1]
     ]
    ],
    [
     '星期六 · 村外|Saturday · fields|土曜・村はずれ',
     [
      ['抄开荒数|Copy acreage figures|開墾面積を写す','册上有几亩，抄下来便回校。|With the acreage copied, you head back to school.|台帳の面積を写して学校へ戻る。',0],
      ['一道开荒|Help break ground|一緒に開墾する','同庄稼人一道做了半日，才晓得这块地硬在何处。|After half a day with the farmers you know where the hard ground lies.|農家の人と半日働き、畑のどこが固いかわかった。',2]
     ]
    ]
   ],
   marks:['同工人共事|Worked with workers|労働者との共同作業','同农民共事|Worked with farmers|農民との共同作業'],
   verdict:['三个地方都到了。若照讲演中说的“结合”二字来查，日记里还找不出一道办的事。|Three places visited. The diary still has no example of the joint work Mao asks for.|三か所を訪ねた。講演のいう「結びつき」に当たる共同作業はまだ日記に見つからない。','这一星期同一方面的人办了事。多跑一次地方，未必多结一层关系。|You have worked with one group. An extra visit need not make a new connection.|一方の人々と一緒に仕事をした。訪問を増やすだけで新たな関係ができるとは限らない。','工人、农民两方面都有人同你办过事。把它同原文所说延安青年开荒的事对读。一个星期还看不出往来能否长久。|You have worked with both workers and farmers. Compare it with the land reclamation in the speech. A week cannot tell us which ties will last.|労働者とも農民とも仕事をした。講演の延安の青年の開墾と読み比べたい。一週間で関係の長続きまではわからない。']}},
 'v2-17':{title:'记者截稿以前|Before the correspondent files|記者の締め切りまで',
  prompt:'九月一日，替《新华日报》整理一次谈话。协定已经签字。你动笔说中国的战局进到了相持，须把答话中两个“条件”一并发去。试删其一，看哪句话失了根据。|1 September. You are writing for the New China Daily. The pact is signed. Can you report that the war in China has reached a stalemate if either of the two conditions in Mao’s answer is missing?|九月一日、記者が原稿に書くのは条約の調印と、中国の戦局についての毛の判断だ。「日本の困難が増す」「中国が妥協しない」を一つずつ外し、どちらの項目が書けなくなるかを見てみよう。',
  more:[
   [14,'正面相持，敌后吃紧|Front settles, fighting intensifies in the rear|正面で対峙、敵後では激化','敌后斗争的局面就要紧张'],
   [25,'协定签字日|Date of signature|調印日','八月二十三日']
  ],
  board:{kind:'gate',
   initial:7,
   heading:'九月一日发稿|Copy for 1 September|九月一日の原稿',
   levers:['协定已签|Pact signed|調印済み','日本更困难|Japan faces greater difficulties|日本の困難が増す','中国不妥协|China holds firm|中国が妥協しない'],
   lines:[
    [1,'可以查日子的事|A dated event|日付を確認できること','八月二十三日，苏德签订互不侵犯条约。|On 23 August the USSR and Germany signed a non-aggression pact.|八月二十三日、ソ連とドイツは不可侵条約に調印した。','删掉协定，读者便不晓得记者问的从何说起。|Cut the pact and the reader loses the starting point of the interview.|条約を削れば、記者の問いの発端が消える。'],
    [6,'答话里的相持|Stalemate in the answer|答えにある戦略的対峙','两项写齐。可以报道毛泽东在这两个条件下作了这个判断。|Both qualifications are in the copy. You can report that Mao judged a strategic stalemate had begun under those conditions.|二条件がそろった。その条件で戦略的対峙の段階に入ったという毛沢東の判断を伝えられる。','单凭欧洲的协定，写不出中国战局怎样。这里少了判断的前提。|The pact in Europe cannot by itself establish the state of the war in China. A premise is missing.|欧州の条約だけで中国の戦局は決まらない。判断の前提が欠けている。']
   ],
   record:'正面两军相持了，敌后的战斗反会加紧。这也是答话里的估计。报上若只写一个“停”字，乡间读者怕要摇头。|Mao expects fighting behind Japanese lines to intensify as the front settles. A reader living there might well object to a headline saying the war had stopped.|正面で両軍が対峙すれば、日本軍後方では戦闘が激しくなるという見通しだ。戦いが止まると見出しに書けば、現地の読者は首をかしげるだろう。'}},
 'v2-18':{title:'撤销一个机关以后|If the office closes|役所を廃したら',
  prompt:'三位记者问，既要统一，边区政府可否撤销。你替外地来的教员办一张证明，又替农家递一份保地的呈文。试着收掉一枚印，再看前一年布告上还有谁署名。|Three reporters ask if unity requires abolishing the Border Region government. A visiting teacher needs a permit and a farm family seeks protection for its land. Remove one seal and check who else signed last year’s notice.|記者三人が、統一するなら辺区政府を廃止すべきかと尋ねた。外から来た教師の証明書と農家の土地保護の願いを扱う。印を一つ外し、前年の布告を辺区政府と一緒に出した機関を確かめる。',
  model:true,
  externals:[['v2-07',1,'第一条保护的土地|Land covered by clause one|第一条が保護する土地','属于边区管辖地域内']],
  compare:['v2-07',3,'两机关都可出具的证明|Who can issue a certificate|どちらも発給できる証明書','本府或本处同意'],
  board:{kind:'contact',
   heading:'两枚印的布告|A notice with two seals|二つの印の布告',
   face:'pass',
   names:['外来教员|Visiting teacher|外来の教師','分过地的农家|Farm family|分配を受けた農家'],
   business:['两印都在|Both offices|両機関あり','撤政府一印|Remove the civil seal|政府の印を外す','假如两处俱撤|Suppose both offices close|仮に両方を廃止'],
   rows:[
    [
     ['有处可投|Can apply|提出先あり','到边区停留活动，布告第三条要有边区政府或八路军后方留守处的同意和证明。|To stay and work, clause three requires consent and a certificate from the government or the Eighth Route Army’s rear headquarters.|滞在して働くには第三条により辺区政府または八路軍後方留守処の同意と証明が要る。'],
     ['另有一处|One remains|別の窓口あり','照布告的“或”字，教员还可以找留守处申请。能开一张证明，能不能代替边区政府组织抗日？翻到答记者的第二十一段。|The notice says “or”. The teacher can still apply at rear headquarters. Could an office able to issue a permit also take over the government’s job of organising resistance? See §21.|布告には「または」とある。教員は留守処に申請できる。証明書を出せる留守処が、辺区政府に代わって抗日活動をまとめられるのか。答えは第21段にある。'],
     ['无原收件处|No listed office|宛先なし','两处全撤又不指定接办处，照这张布告找不到发证明的人。|Without a successor, neither issuer named in the notice is available.|引継先を決めなければ、布告にある発給先は一つも残らない。']
    ],
    [
     ['共同承诺|Joint pledge|共同の約束','设这户在国内和平开始时已属边区管辖，地已分过，第一条保护这一户的既得利益。|Assume the family lived under Border Region jurisdiction and had received land by the start of domestic peace. Clause one protects those gains.|国内和平が始まった時点で辺区の管轄下にあり、すでに土地を分けられた家とする。第一条はその既得権益を守る。'],
     ['手续待定|Procedure unclear|手続き未定','留守处也是署名人。撤销政府以后民事怎样交接，布告没说。|Rear headquarters also signed. The notice says nothing about transfer of civil claims after abolition.|留守処も発行者だ。政府廃止後の民事の引継ぎは書かれていない。'],
     ['呈文未投|Petition undelivered|未提出','经办的两个名字都划掉了。谈话中毛泽东主张保留边区，统一在抗战、团结和进步上。|Both names are gone. In the interview Mao argues for retaining the region and uniting around resistance, solidarity and progress.|二つの宛先が消えた。談話で毛沢東は辺区を残し、抗戦、団結、進歩で統一するよう求める。']
    ]
   ]}},
 'v2-19':{title:'波兰来电和中国报纸|Polish dispatches on a Chinese desk|ポーランド発の電報と中国の新聞',
  prompt:'先读九月的文章，再翻出后来公开的秘密议定书。关于苏军进兵波兰的理由，哪一点得重新考虑？这份文件又能告诉你，中国后来收到了多少援助吗？|Read the September article, then open the secret protocol made public later. How does it affect Mao’s explanation for Soviet troops entering Poland? Can it tell you how much aid China received?|まず九月の文章を読み、のちに公表された秘密議定書を開く。ソ連軍がポーランドに入った理由について、どの説明を考え直す必要があるか。中国がその後受け取った援助の量までわかるだろうか。',
  references:[
   ['美国大屠杀纪念馆 · 波兰遭入侵|USHMM · Invasion of Poland|米国ホロコースト記念博物館・ポーランド侵攻','https://encyclopedia.ushmm.org/content/en/article/invasion-of-poland-fall-1939'],
   ['耶鲁大学文献库 · 秘密附加议定书|Yale Avalon Project · Secret Additional Protocol|イェール大学史料集・秘密追加議定書','https://avalon.law.yale.edu/20th_century/addsepro.asp']
  ],
  board:{kind:'evidence',heading:'九月二十八日的文章|The article of 28 September|九月二十八日の文章',
   protocol:'后查 · 八月二十三日，苏德秘密附加议定书已经谈到两国在波兰划分势力范围。毛泽东这篇文章没有附这份文件。|Later evidence · The secret Soviet–German protocol of 23 August had already addressed spheres of influence in Poland. The article did not include this document.|後からの照合　八月二十三日の独ソ秘密追加議定書はすでにポーランドにおける両国の勢力圏の分割に触れていた。毛の文章にこの文書は添えられていない。',
   questions:[
    ["德军、苏军|Two armies|ドイツ軍とソ連軍", "九月一日波兰西部的战事和十七日东面的进兵。|War in western Poland on 1 September and the invasion from the east on the 17th.|九月一日のポーランド西部の戦闘と十七日の東からの侵攻。", "九月一日德军侵入波兰。十七日苏军从东面侵入。日期可查页末资料。|German forces invaded Poland on 1 September. Soviet forces invaded from the east on the 17th. See the sources below.|九月一日にドイツ軍が、十七日にソ連軍が東からポーランドに侵攻した。日付は下の史料で確認できる。", "议定书记的是八月两国怎样打算。九月哪天进兵，还得查两军行动的记录。|The protocol records plans made in August. The dates when armies actually entered Poland need separate records.|議定書にあるのは八月の両国の取り決めだ。九月の進軍日は別の記録で確かめる必要がある。"],
    ["苏军的目的|Soviet motives|ソ連軍の目的", "著者说，苏军此举意在制止德国东进。|Mao says the Soviet move was meant to stop Germany advancing east.|著者はソ連軍の狙いをドイツの東進阻止とする。", "毛泽东称苏军要解放受压迫的民族，并制止德国东进。这是他给出的理由。本文没有波兰居民的证词。|Mao argues that Soviet forces aimed to free oppressed peoples and halt German expansion eastwards. The article gives no testimony from residents of Poland.|毛沢東は、被抑圧民族の解放とドイツの東進阻止を理由に挙げた。本文にポーランド住民の証言はない。", "若只看毛泽东的解释，便漏了苏德已经私下划分势力范围这件事。两国的打算仍不能代替当地居民的看法。|Mao’s defence leaves out the prior division of spheres of influence. Neither government speaks here for people living in Poland.|毛の説明には、その前に独ソが勢力圏を取り決めていたことが出てこない。どちらの国の取り決めからもポーランドの住民の考えは分からない。"],
    ["中国的外援|Aid to China|中国への援助", "诺蒙坎停战，作者估计援华的可能性增加。|After the Nomonhan ceasefire Mao sees greater scope for aid to China.|ノモンハン停戦後、対中援助の可能性は増すと見る。", "有读者担心诺蒙坎停战后苏联不再援华。毛泽东估计援助可能增加。这一段没有列实际交付的物资。|Some feared Soviet aid might end after the Nomonhan ceasefire. Mao expected more scope for aid. There is no inventory of deliveries here.|ノモンハン停戦でソ連の援助が途絶えると心配する人に、著者は援助の可能性は増すと答えた。引渡しの明細はない。", "这份议定书谈的是欧洲各地。它能改变我们对波兰事件的理解，却没有记载后来运到中国的物资。|The document changes how one might read the Polish case. It concerns Europe and gives no record of subsequent deliveries to China.|ポーランドの件は読み直せるが、議定書が扱うのは欧州である。その後中国へ届いた物資の記録は載っていない。"],
   ]}},
 'v2-21':{title:'战线以外的另一层|A second layer beyond the front|戦線の外にもう一枚',
  prompt:'十月十日。把武汉、重庆标在一张图上。先照军队的占驻看，再换一张透明纸，顺着本文头两条把日本企图达到的目的标出来。|10 October. Mark Wuhan and Chongqing. Locate the forces holding the two cities. On a second sheet trace the aims Mao attributes to Japan in the opening two points.|十月十日の武漢と重慶を比べる。どちらの側が各都市を押さえているかを見たら、図を「著者の見通し」に切り替える。毛は日本側の次の狙いをどう見ていたか。',
  board:{kind:'survey',
   heading:'长江两地|Along the Yangtze|長江沿いの二都市',
   box:[110.4,30,15.3],
   towns:[
    ['chongqing',8,27],
    ['wuhan',-12,-28]
   ],
   steps:['武汉一带|Wuhan area|武漢周辺','重庆一带|Chongqing area|重慶周辺'],
   layers:['已经占驻|Who holds it|占有','作者的估计|Mao’s assessment|著者の見通し'],
   sheets:[
    [
     [
      ['republic','occupied'],
      '武汉在日军手里，重庆是国民政府所在地。|Japan holds Wuhan. Chongqing is the seat of the National Government.|武漢は日本軍の占領下、重慶は国民政府の所在地。',
      '武汉失守已经近一年。城里换了旗，周围还有抗日力量活动。点第二层，看作者认为日本还要办些什么。|Nearly a year has passed since Wuhan fell. Resistance continues in the surrounding region. Change layers for Mao’s view of Japan’s next aims.|武漢陥落からまもなく一年。周辺では抗日勢力が活動を続ける。図を替えて著者が見る日本の次の狙いを読む。'
     ],
     [
      ['republic','?occupied'],
      '虚圈 · 在占领区巩固控制|Ring · consolidating occupation|破線の輪・占領支配の強化',
      '文中列出“扫荡”、经济开发和建立伪政权。城里已有驻军，何以还要另立政权，读第一条便有着落。|Mao lists military sweeps, economic exploitation and puppet administrations. A garrison alone could not run everyday affairs.|第一項は「掃討」、経済開発、傀儡政権の樹立を挙げる。駐留軍だけでは日々の行政は回らない。'
     ]
    ],
    [
     [
      ['republic','occupied'],
      '重庆在日军占领线以外。|Chongqing lies outside the occupied area.|重慶は日本軍の占領地外。',
      '颜色到这里换了，不能便说日本的压力也到此为止。|A change in colour does not tell you where Japanese pressure ends.|色が替わっても、日本の圧力がそこで終わるとは言えない。'
     ],
     [
      ['?republic','occupied'],
      '虚圈 · 政治分化所指的后方|Ring · political pressure in the rear|破線の輪・後方への政治工作',
      '分化国共、引诱国民政府投降，是毛泽东对日本政策的判断。虚圈没有把重庆划作占领地，也不指认城内某次行动。|Mao sees attempts to split the alliance and induce surrender. The ring marks neither occupation of Chongqing nor a specific operation in town.|国共を分裂させ国民政府を降伏させる狙いだと著者は見る。輪は重慶の占領や市内の特定の事件を示すものではない。'
     ]
    ]
   ],
   map:['nov39','front39']}},
 'v2-22':{title:'报到处的三扇门|Three doors at the registration desk|受付の三つの窓口',
  prompt:'一个青年带着中学文凭到抗日地区报到，愿教书，会记账，眼下不打算入党。把同一份履历送往三处。换一种收人的办法，看看缺额。|A young school graduate offers to teach and keep accounts in a resistance area but does not plan to join the Party. Send the same application to three offices. Change the admissions rule and see which posts remain vacant.|中学を卒業した青年が抗日地区に来た。教えることも帳簿をつけることもできるが、いまは入党を考えていない。同じ履歴書を三つの窓口に回し、受入条件を替える。',
  model:true,
  board:{kind:'contact',
   face:'school',
   heading:'报到簿 · 岗位为设例|Register · sample posts|受付簿・仮の募集',
   names:['军队|Army|軍','学校|School|学校','地方党部|Local branch|地方党部'],
   business:['只收党员|Members only|党員だけ','查实后共事|Work after checks|確認後に協働'],
   rows:[
    [
     ['文书空缺|Clerk needed|書記は欠員','缺一个会写信的。青年还未入党，按此门槛不能来。|Someone must write letters. The applicant cannot serve under this rule.|手紙を書ける人が要るが、入党していないので採れない。'],
     ['试做文书|Try clerical work|書記を任せる','如确实可靠，可同老干部一道做事。文件还要求根据真凭实据审查。|Once reliability is established, the recruit can work with experienced staff. The directive requires real evidence for adverse findings.|信頼を確認できれば古参と働ける。排除には確かな証拠が必要だと指示している。']
    ],
    [
     ['夜课待人|No evening teacher|夜学の教師不在','教室有人来听，能教的人还在门外。|Learners are waiting inside. A potential teacher waits outside.|教室では人が待ち、教えられる人が戸口に残る。'],
     ['排进课表|Class staffed|授業を組める','先让青年教识字，能不能入党另按条件办。|The graduate can teach reading. Party admission is a separate decision.|読み書きを教えてもらう。入党は別に条件を確かめる。']
    ],
    [
     ['账簿无人接|Books unattended|帳簿の係が空く','连协助地方工作也须先入党，合作的一条路就堵了。|Requiring membership even for help with accounts closes an avenue of cooperation.|帳簿を手伝うだけでも入党が要るなら、協力の道が一つ閉ざされる。'],
     ['一起办事|Joint work|一緒に働く','按文中第三条，可同不愿入党而适合工作的人建立合作关系。党籍一栏照旧留空。|Point three allows cooperation with suitable people who do not wish to join. The membership field stays blank.|第三項は、適任で入党を望まない人とも協力できるとする。党籍の欄は空白のままだ。']
    ]
   ]}},
 'v2-27':{title:'二月一日开会以前|Preparing the 1 February meeting|二月一日の大会まで',
  prompt:'一月二十八日，延安已经定下会期。翻开给各地的通知，看看要请谁到会。到二月一日，再查延安会场上讲了些什么。|On 28 January Yan’an has set a date for a meeting. Read the circular to see whom other regions should invite. On 1 February, check what was said at the meeting in Yan’an.|一月二十八日、延安の会期が決まった。各地への通知で招く相手を確かめる。二月一日になったら、延安の会場で何が語られたかを調べよう。',
  board:{kind:'dateline',
   heading:'大会筹备簿|Rally notebook|大会準備帳',
   dates:[
    ['1 月 28 日|28 Jan|1月28日','先收党内通知。|The internal notice arrives.|まず党内通知が届く。'],
    ['2 月 1 日|1 Feb|2月1日','延安各界开会。|Public meeting in Yan’an.|延安で各界が集まる。']
   ],
   cables:[
    [0,'延安会期|Yan’an date|延安の日程','延安定在二月一日，反对汪精卫的协定。|Yan’an sets 1 February for a rally against Wang Jingwei’s agreement.|延安では汪精衛の協定に反対する大会を二月一日とした。','写进日历的是预定日期。看下一篇才知道当天讲了些什么。|The diary gives a plan. The next article supplies the speech.|手帳に記したのは予定。実際の演説は次の篇で読める。'],
    [0,'各地通知|Other places|各地への通知','各地定在二月上旬或中旬，联络各界和国民党抗日派。|Elsewhere, organize in early or mid-February with local groups and Kuomintang members supporting resistance.|各地は二月上旬か中旬。各界と国民党の抗日派に連絡を取る。','一纸通知下去，不能据此填报各地已经到会的人数。|An instruction is no evidence of local attendance.|通知には各地で実際に何人集まったかは出ない。'],
    [1,'会场开头|Opening words|演説の冒頭','声讨汪精卫，团结一切抗日力量，反对反共顽固派。|Denounce Wang, unite all who resist Japan and oppose die-hard anti-Communists.|汪精衛を糾弾し、すべての抗日勢力を結集し、反共頑迷派に反対する。','内部通知写明请谁来。公开讲话先说在场的人为何聚在这里。|The circular lists people to invite. The speech opens with why those present have gathered.|内部通知は招く相手、演説の冒頭は集まった理由を示す。']
   ],
   future:'会还没有开。留着这一栏，到了二月一日再看。|The meeting has yet to take place. Reopen this entry on 1 February.|大会はまだ開かれていない。二月一日にこの欄を開こう。'}},
 'v2-29':{title:'十条电文的收报簿|Ten demands on the telegraph desk|十項目の受信簿',
  prompt:'电报第五条提到西安一带被拘的青年，第六条提到前线缺衣少药。换一条读，看看每一项要求背后还缺什么凭据。|Point five concerns young people detained near Xi’an. Point six raises shortages of clothing and medicine at the front. Follow each demand as far as the evidence allows.|第五項には西安付近で拘束された青年、第六項には前線の衣服と医薬品の不足が出てくる。項目を選ぶと、何を求め、何が未確認かが分かる。',

  only:[
   [0,'电报发给谁|Addressees|宛先','愿国民政府'],
   [1,'一　全国讨汪|1 · Denounce Wang|一　汪の糾弾','一曰全国讨汪'],
   [2,'二　加紧团结|2 · Unity|二　団結','二曰加紧团结'],
   [3,'三　厉行宪政|3 · Constitutional government|三　憲政','三曰厉行宪政'],
   [4,'四　制止磨擦|4 · Stop the clashes|四　衝突','四曰制止磨擦'],
   [5,'五　保护青年|5 · Young people|五　青年の保護','五曰保护青年'],
   [6,'六　援助前线|6 · Supply the front|六　前線の援助','六曰援助前线'],
   [7,'七　特务机关|7 · Secret services|七　特務機関','七曰取缔特务机关'],
   [8,'八　贪官污吏|8 · Official corruption|八　汚職官吏','八曰取缔贪官污吏'],
   [9,'九　总理遗嘱|9 · Sun’s testament|九　孫文の遺嘱','九曰实行'],
   [10,'十　三民主义|10 · Three Principles|十　三民主義','十曰实行三民主义'],
   [13,'要纲与密约|Outline and secret agreement|要綱と密約','其内容有所修改']
  ],
  board:{kind:'register',
   heading:'延安大会通电 · 十条|Ten demands from Yan’an|延安の大会から各地への電報　十項目',
   lists:[
    ['讨汪|Denounce Wang|汪の糾弾','汪精卫同日方订约，电文还指有暗中附和的人。|The wire cites Wang’s agreement with Japan and alleges hidden support.|汪精衛の対日協定と、ひそかに同調する者を挙げる。','政府下令，发动全国声讨。|A government call for national denunciation.|政府が全国に糾弾を呼びかける。','注〔1〕区分了香港公布的《要纲》和十二月三十日秘密签订的修订文本。暗中附和的指控须另查。|Note 1 distinguishes the outline published in Hong Kong from the revised agreement signed secretly on 30 December. Claims of covert support need separate evidence.|注〔1〕は香港で公表された要綱と十二月三十日に秘密裏に結ばれた修正版を区別する。ひそかな支持の有無は別に調べる。'],
    ['团结|Unity|団結','有人把取消别的抗日力量叫作统一。|Some call for unity by dissolving other resistance forces.|他の抗日勢力の解消を統一と呼ぶ者がいる。','平等看待、接济地方抗日力量。|Support local resistance forces without discrimination.|地元の抗日勢力を公平に支える。','要看接济是否一样，须调各地领款、领物的单据。|Compare receipts for funds and supplies by region.|各地の金品の受領書を比べる。'],
    ['宪政|Constitution|憲政','言论和党派活动受限制。|Speech and party activity face restrictions.|言論と政党活動に制限がある。','开放党禁，扶植舆论。|Lift bans on parties and foster public debate.|政党の禁を解き世論を育てる。','须把成文规定和报刊能否出版对照起来。|Compare written rules with what papers could publish.|規定と実際に発行できた紙面を比べる。'],
    ['磨擦|Clashes|衝突','电文列举山西等地抗日阵营内部的冲突。|The wire lists conflicts within the resistance, including in Shanxi.|山西などでの抗日陣営内の衝突を列挙する。','追究责任，制止再犯。|Investigate responsibility and prevent repetition.|責任を追及し再発を防ぐ。','同地同日各方的报告要并看。|Seek reports from all sides for the same places and dates.|同じ日付、同じ場所の各側の記録が要る。'],
    ['青年|Youth|青年','电称西安附近拘有七百余名进步青年。|The wire reports over 700 young progressives detained near Xi’an.|西安付近で進歩的な青年七百人余りが拘束されていると訴える。','撤销集中营，保护青年。|Close the camp and protect young people.|収容所を廃し、青年を保護する。','七百余是电文的数字。要逐人查名册、拘押和释放记录。|The figure comes from the wire. It needs checking against names, detention records and releases.|人数は電文による。名簿、拘束、釈放の記録と一人ずつ照合する。'],
    ['前线|Front|前線','电称八路军、新四军等衣食单薄，医疗不足。|The Eighth Route and New Fourth Armies and others are said to lack clothes, food and care.|八路軍、新四軍などで衣食や医療が不足していると訴える。','补给有功军队，制止诬陷。|Supply the troops and curb false accusations.|軍の補給を充実させ、中傷を止める。','发出多少，送到多少，须对照两头的账。通电本身不是收据。|Match issues to receipts at the front. The appeal cannot tell us what arrived.|発送簿と現地の受領簿を突き合わせる。電文だけで到着数はわからない。'],
    ['特务机关|Secret services|特務機関','电报指控这些机关把力量用在对内。|The wire accuses the agencies of turning against fellow citizens.|国内の人々を取り締まっていると非難する。','取缔、改组，把职责限定在对敌和汉奸。|Reorganize the agencies and limit their remit to the enemy and collaborators.|機関を改組し、任務を敵と対敵協力者に限る。','机构命令和具体案件分开查。|Check institutional orders separately from individual cases.|機関への命令と個別の事件は別々に調べる。'],
    ['贪污|Graft|汚職','灾民难民的救济也有人借以发财。|The wire alleges profiteering even from relief funds.|被災者や難民の救済で私腹を肥やす者もいるという。','查禁贪污。|Act against corrupt officials.|汚職を取り締まる。','钱拨了，灾民有没有领到，要找放款簿，也要找领款人。|Check both the relief accounts and what families actually received.|支出簿と受給者の双方で確かめる。'],
    ['遗嘱|Sun’s will|孫文の遺訓','文中说诵读《总理遗嘱》的人多，照办的少。|Many recite Sun Yat-sen’s testament, says the wire, but few act on it.|孫文の遺訓を唱える人は多いが、実行は少ないという。','依照唤起民众的主张办事。|Act on the call to arouse the people.|民衆を奮い立たせるという遺訓を実行する。','找得到诵读的记录，还要看团体能否开会。|Beyond ceremonial readings, could groups actually meet?|朗読の記録に加え、実際に団体が集会を開けたかを調べる。'],
    ['三民主义|Three Principles|三民主義','电报把抗日、民主权利、百姓生活逐件列出。|Resistance, democratic rights and livelihoods are examined separately.|抗日、民主的権利、暮らしを別々に取り上げる。','重申实行三民主义，并有赏罚。|Reaffirm the Three Principles of the People and enforce them.|三民主義の実行を改めて命じ賞罰を設ける。','三项各有自己的凭据。一纸回电还看不出生活有没有改善。|Each needs its own evidence. A reply alone cannot establish better living conditions.|三項それぞれに根拠が要る。返電だけで暮らしの改善はわからない。']
   ]}},
 'v2-30':{title:'工厂的读报人|A reader on the factory floor|工場で『中国工人』を読む人',
  prompt:'工歇的时候，《中国工人》传到你手里。读一读办报人的话，挑一件希望他改的事，退回一张意见条。可以自己添几句，留在手记里。|On a break you get hold of The Chinese Worker. Read the editor’s brief and send back a suggestion on paper. You can add a few words of your own to the journal.|休憩時間に『中国工人』が回ってきた。本文で毛が「この新聞」と呼んだ月刊誌だ。文章のどこを直してほしいか、読者の立場で編集部への意見を選ぶ。自分の言葉も手記に残せる。',
  model:true,
  board:{kind:'edit',
   heading:'工歇时的校样|A proof on the break|休憩中の校正刷り',
   at:4,
   address:'给编辑同志|To the editor|編集部へ',
   issues:[
    ['死板|Too stiff|堅苦しい','你叫我们写活些。能不能先讲昨晚夜班的事？|You ask us to write vividly. Could we start with last night’s shift?|生き生きと書けという。それなら昨晩の夜勤の話から始めてはどうか。','昨夜夜班换了人，接班的一摸，机子还是热的。请把两班人碰头的情形写来。|The machine was still hot when the next shift came on. Tell us what happened when the two shifts met.|昨晩、引き継ぐ人が触ると機械はまだ熱かった。交替のときの様子を書いてほしい。'],
    ['老套|Stock phrases|決まり文句','往后若每期只说大家努力，我们还是不晓得谁多做了一件事，哪一件办不下去。|If every issue just calls for more effort, how will we know who did extra work and what held them up?|これから毎号、努力しようとだけ書いたら、誰が余分に働き、何で行き詰まったかはわからない。','一班人提议办夜校。地方借到了，教员还没请着。哪一家工厂办过，请来信。|A shift wants an evening school. They have a room but no teacher. Write in if your factory has tried it.|夜学を開きたいという班がある。部屋は借りたが、先生がいない。開いたことのある工場から便りがほしい。'],
    ['看不懂|Hard to follow|わかりにくい','要读者提意见，不妨把写法也讲得具体些。|You want letters from readers. Tell us what to put in one.|意見を求めるなら、何を書いたらよいかも教えてほしい。','哪一行看不明白，就把那一行抄来。有一句意见，就写一句。|Copy out the line that puzzled you. One sentence of comment will do.|わからない一行を書き写して送ってほしい。意見はひと言でもいい。']
   ]}},
 'v2-32':{title:'延安会场外的收件人|Beyond the meeting hall in Yan’an|延安の会場の外へ',
  prompt:'宪政促进会在延安开了会。会外还有人不晓得你们议了什么。假定只有一次传递的工夫，选一条路，再查能不能收到回音。|The constitutional government association has met in Yan’an. People elsewhere still do not know what was discussed. Suppose there is time for one dispatch. Choose a channel and check who could reply.|延安で憲政促進会が開かれた。会場の外には内容を知らない人もいる。一度だけ伝える時間があるとし、方法を選んで返事をもらえそうな相手を確かめる。',
  model:true,
  board:{kind:'relay',
   heading:'议事消息 · 设例|Proceedings · example|議事の知らせ・仮例',
   message:'请各方议一议怎样实行宪政。|Discuss how constitutional government might work.|どう憲政を実行するか、各方面で話し合ってほしい。',
   people:['到会的代表|Delegates in the hall|会場の代表','外地报馆|Distant editor|他地方の新聞社','夜校读报组|Evening readers|夜学の読書会'],
   follow:'等一封回信|Wait for a reply|返事を待つ',
   channels:[
    ['再开会|Meet again|もう一度集会',1,'只通知原来的到会人。|Only those present are called back.|出席者だけに再度知らせた。','代表可以当面问，外地人却连问题也没听到。|Delegates can ask questions at once. Distant readers have yet to hear the proposal.|代表はその場で尋ねられる。遠くの人には問いも届かない。'],
    ['打电报|Wire a paper|打電',2,'把电报送到外地一家报馆。|The wire reaches one newspaper out of town.|他地方の新聞社一社に届いた。','收报和登报又隔了一层。要知夜校的人看见没有，得再查有没有刊发、有没有报送到。|Receipt is one step short of publication. Check printing and delivery before claiming the reading group saw it.|受信と掲載は別だ。夜学で読めたかは掲載と配達の両方を確かめる。'],
    ['写成文章|Publish an article|記事にする',6,'设报馆刊出，夜校订有这张报。|Assume publication and a subscription at the school.|新聞に載り夜学が購読していたと仮定する。','读报组回信追问，照这套办法，本地人能不能自由结社，能不能自己选举？这样的来信，才给会上的人送来一件要研究的实事。|The reading group writes back. Would people here be free to form associations and hold elections? Now the meeting has a specific problem to investigate.|読書会から手紙が来た。この地域でも自由に団体をつくり、自分たちで選挙ができるのか。会の参加者には、具体的に調べるべきことができた。']
   ]}},
 'v2-34':{title:'“中间”的三个位置|Three positions in the middle|「中間」にいる三者',
  prompt:'三月的抗日统一战线策略报告，把三种人都列在中间。请他们坐在一桌。先谈眼前的一桩利害，再谈要同哪一方合作。下列各席依据文中的分类设想，个人怎样作主还不知道。|A March report places three groups in the middle. Seat their representatives at one table. Examine what is at stake before discussing cooperation. These seats illustrate Mao’s categories. No individual’s decision is known.|三月の統一戦線に関する報告は三者を中間に置いた。一卓に着いてもらい、利害を見てから協力について考える。席は本文の分類に基づく仮例で、個人の決断はわからない。',
  model:true,
  board:{kind:'contact',
   face:'meeting',
   heading:'三张座签|Three place cards|三枚の席札',
   names:['本地厂主|Local mill owner|地元の工場主','开明绅士|Reform-minded gentry|改革に理解のある名望家','地方实力派|Regional commander|地方軍の有力者'],
   business:['本身的利害|Own interests|自分の利害','同别派的关系|Other groups|他派との関係'],
   rows:[
    [
     ['工厂|Mill|工場','厂主同工人有利害冲突，自己的工厂在沦陷区又受日方压迫。|The owner has disputes with workers and faces Japanese pressure in occupied territory.|工場主は労働者と対立を抱え、占領地では日本側の圧迫も受ける。'],
     ['政治权利|Political rights|政治的権利','在国民党统治下，也受大地主、大资产阶级的限制。作者据此谈到他们争取宪政的理由。|Large landlords and big capital also constrain the owner under Kuomintang rule. Mao connects this to demands for constitutional government.|国民党支配下でも大地主と大資本に制約される。著者はそこに憲政を求める理由を見る。']
    ],
    [
     ['田租|Rent|小作料','文中把这部分绅士列为地主中的左翼。他收租，同农民仍有矛盾。|Mao places this group on the left among landlords. Collecting rent still sets them at odds with peasants.|地主の左派と位置づけられた人々だ。小作料を取る以上、農民との対立は残る。'],
     ['乡里|Local power|地元の力関係','同大地主也有冲突。肯不肯在一件事情上合作，不能单从收租一项推定。|There can also be conflicts with the largest landlords. Rent alone cannot tell us whether cooperation is possible.|大地主とも対立することがある。一つの事柄で協力するかは小作料だけでは決まらない。']
    ],
    [
     ['地方军|Regional forces|地方軍','有的有地盘，有的只有不属嫡系的军队。两种情形都写在这一项里。|Some have territory. Others command troops outside the central leadership’s own forces. The text includes both.|地盤をもつ者もいれば、中央の直系でない部隊だけを率いる者もいる。両者がこの項に入る。'],
     ['抗日与暂时中立|Two different conflicts|抗日と一時的な中立','在抗日上，可以同这些地方军合作。共产党同顽固派斗争时，至多可能争取到他们暂时中立。说到共同建立政权，他们又不愿参加。|Mao thought these regional forces could work with the Communists against Japan. In a clash with Kuomintang hardliners he expected at most temporary neutrality from them. He saw little willingness to share a government.|日本への抵抗では地方軍と協力できる。共産党が国民党の強硬派と争う時は、一時的な中立を取りつけるのがせいぜいで、共同で政権をつくる意思はないと毛は見た。']
    ]
   ]}},
 'v2-35':{title:'一份指示，两类地区|One directive for two kinds of territory|東南局への一通の指示、二つの地域',
  prompt:'东南局收到一份指示，头一条叫放手发展，第六条叫谨慎从事。把省去的地名放回地图，看看两条各管什么地方。第六条末了还有一句例外。|The Southeast Bureau received one directive. The first point urged expansion, the sixth caution. Put the place names back on the map to see where each applied. Check the exception at the end of the sixth point.|東南局が受け取った一通の指示で、第一項は思い切って広げよ、第六項は慎重にせよと説く。地名を地図に戻し、それぞれどの地域に当てはまるかを確かめる。第六項の末尾にはただし書きもある。',
  more:[[20,'指示的收件机关|Actual addressee|実際の宛先','中共中央东南局']],
  board:{kind:'survey',
   conceal:true,
   heading:'五月四日的指示|Directive of 4 May|五月四日の指示',
   box:[114.1,30.2,19.5],
   towns:[
    ['chongqing',9,21],
    ['jingxian',-12,20],
    ['shanghai',-6,-23]
   ],
   steps:['第一条|Point 1|第一項','第六条|Point 6|第六項'],
   layers:['抄件|Copy|写し','补地名|Restore places|地名を戻す'],
   sheets:[
    [
     [
      ['-','-','-'],
      '第一条　放手发展。|Point 1 · Expand freely.|第一項　思い切って広げる。',
      '抄件省下了开头几个字。送错地方，会把战争区域内的主张当作各地通例。|The opening words are missing. A misdirected copy might turn a policy for war zones into a rule for every place.|書き出しの地名が抜けている。どの地域での話かを取り違えると、戦区の方針をどこにでも当てはめてしまう。'
     ],
     [
      ['-','fifth','-'],
      '皖南泾县 · 新四军军部所在，战区举例。|Jing County in southern Anhui · New Fourth Army headquarters, a war-zone example.|皖南の涇県・新四軍軍部の所在地。戦区の例。',
      '第一条讲敌后地区和战争区域。本文还举到江苏。红三角只作定位，不表示全县归一方管。|Point one names areas behind Japanese lines and war zones. Jiangsu also appears in the text. The triangle locates one headquarters, without assigning the county.|第一項は敵後と戦区を指す。本文には江蘇の例もある。赤い三角は軍部の位置だけで県全体の支配を示さない。'
     ]
    ],
    [
     [
      ['-','-','-'],
      '第六条　办事须谨慎。|Point 6 · Proceed cautiously.|第六項　慎重に行う。',
      '同一份文件里换了口气。先查开头的地点，不必先判哪句抄错。|The tone has changed within a single document. Check the place before blaming the copyist.|同じ文書の中で調子が変わった。誤写と決める前に地名を見よう。'
     ],
     [
      ['republic','-','japan'],
      '重庆 · 国民政府所在地。上海 · 日占华界。|Chongqing · National Government seat. Shanghai · occupied Chinese districts.|重慶・国民政府所在地。上海・日本軍占領下の中国側管轄地。',
      '第六条讲国民党统治区，末句又特别说到上海、南京等日占城乡，方针基本相同。只按敌后两字笼统分拨，上海这件便会送错。|Point six addresses Kuomintang territory. Its final sentence extends much the same policy to Japanese-occupied cities and villages, naming Shanghai and Nanjing. A simple division by front line would misfile Shanghai.|第六項は国民党支配区を論じ、末尾で上海、南京など日本軍占領下の都市や農村でも基本的に同じ方針をとるとした。前線の内外だけで分けると上海を取り違える。'
     ]
    ]
   ],
   map:['mar40','south40']}},
 'v2-36':{title:'合作的两道界线|Two limits on cooperation|協力に引かれた二本の線',
  prompt:'七月五日。给敌后一个民意机关排九个席位。其余八席已有两名中共党员、六名其他抗日民主人士。补好末一席，再翻开友军名册，看同一个办法还用不用得上。|5 July. Fill a nine-seat representative body behind Japanese lines. Two Communists and six other supporters of resistance and democracy are seated. Fill the last seat, then open the allied army’s roll.|七月五日、日本軍後方の民意機関に九議席。共産党員二人、その他の抗日民主人士六人が決まった。残る一席を埋めてから、友軍の名簿にも同じ考えが通じるか見る。',
  model:true,
  board:{kind:'thirds'}},
 'v2-37':{title:'两地的田契|Land deeds in two districts|二つの地域の土地証書',
  prompt:'假定一块田收一百份粮，原约交租六十。试从旧租里减去四分之一，再试照全收成分。然后把旧契带到一九四八年谈新区工作的文件旁，分查地权、田租、借据。|Take a field yielding 100 units of grain with 60 due in rent. Cut a quarter off the old rent, then try dividing the crop afresh. Set that deed beside the 1948 instructions for newly held areas and check title, rent and debts.|収穫百、元の小作料六十の田を例にする。元の小作料から四分の一を引き、次に収穫そのものを分け直す。一九四八年の新区の文書と並べ、土地の所有権、小作料、借用証を調べる。',
  model:true,
  references:[
   ['《齐河县志》 · 二五减租|Qihe county gazetteer · rent reduction|『斉河県志』・二割五分減租','https://shandong-chorography.org/database/ce8/section/1/article/302/'],
   ['《论政策》英译 · 佃户分成|On Policy · tenants’ shares in the English edition|『政策について』英訳・小作人の取り分','https://www.marxists.org/reference/archive/mao/selected-works/volume-2/mswv2_37.htm']
  ],
  board:{kind:'rent'}},
 'v2-38':{title:'同一天的两种公文|Two documents dated the same day|同日付の二つの文書',
  prompt:'部队接到重建新四军的命令，报馆收到同一天的谈话。换一个人名，分别看他的处境和两份文书对他的说法。|On 20 January the Communist military leadership issued an order to reorganise the New Fourth Army and a statement for the press. What did each say about Ye Ting and Chen Yi?|部隊には新四軍再建の命令、新聞社には同じ日付の談話が届いた。人名を切り替えて二つの文書を読み比べる。',
  more:[
   [31,'谈话的第四项|Fourth demand|談話の第四項','恢复叶挺自由'],
   [40,'谈话末尾的任命|Appointments at the close|談話末尾の任命','陈毅为代理军长']
  ],
  board:{kind:'pairing',
   heading:'一九四一年一月二十日|20 January 1941|一九四一年一月二十日',
   sides:['命令 · 给部队|Order to the troops|命令・部隊へ','谈话 · 对外发表|Public statement|談話・対外発表'],
   lenses:[
    ['叶挺|Ye Ting|葉挺','军长叶挺负伤被扣，命令据此另派代理军长。|Commander Ye Ting is wounded and detained. An acting commander is appointed.|軍長葉挺が負傷し拘束されたため、軍長代理を任命する。','十二项要求中的第四项是恢复叶挺自由，继续担任军长。|Point four of the twelve demands calls for Ye’s release and continuation in office.|十二の要求の第四は、葉挺を釈放し軍長を続けさせること。','命令里已派人代理，谈话里仍要求原军长复职。提出释放的要求，还不能写成已经释放。|An acting appointment and a demand to restore the commander coexist. A request for release is no report of release.|代理の任命と元の軍長を戻す要求が並ぶ。釈放を求めたことと釈放されたことを分ける。'],
    ['陈毅|Chen Yi|陳毅','原任第一支队长的陈毅，受命代理军长。|Chen Yi, previously commander of the First Detachment, becomes acting army commander.|第一支隊長だった陳毅を軍長代理とする。','谈话结尾也列出这一项任命，说明新四军还有哪些部队。|The statement repeats the appointment at the end and describes the remaining forces.|談話末尾でもこの任命を挙げ、新四軍の残る部隊について述べた。','对部队是任命，对外界是宣布已经下了命令。两处都须保留“代理”二字。|The order appoints him. The statement announces the order. Both specify “acting”.|命令で任じ、談話で命令を出したと公表する。どちらも「代理」の二字が要る。']
   ]}},
 'v2-39':{title:'出不出席参政会|Whether to take a seat on the council|参政会に出るかどうか',
  prompt:'把国民参政会的材料按日子收起。先停在二月十五日，查当时提出了什么。再翻到三月，分清两份“十二条”和后来对不出席的解释。|Arrange the People’s Political Council file by date. Stop on 15 February and check the demands then on hand. Move into March to distinguish two sets of twelve points and the later account of non-attendance.|国民参政会の記録を日付順に置き、二月十五日にどの要求が出ていたか確かめる。三月に進んで、二組の「十二項目」と欠席についての後の説明を分ける。',
  references:[['三月二日致各党派领导人士书|Letter to party leaders, 2 March|三月二日付各党派指導者宛書簡','https://www.marxists.org/chinese/zhouenlai/215.htm']],
  compare:['v2-38',31,'第一份第四条|Point four of the first set|第一組の第四項','恢复叶挺自由'],
  more:[
   [10,'两份十二条|Two sets of twelve|二組の十二項目','第二个“十二条”'],
   [7,'三月六日的决议|Resolution of 6 March|三月六日の決議','三月六日']
  ],
  board:{kind:'dateline',
   heading:'参政会文书|Council papers|参政会文書',
   dates:[
    ['2 · 15|15 Feb|2月15日','皖南事变后，中共参政员已提出要求。|Communist councillors present demands after the Southern Anhui Incident.|皖南事件後、共産党の参政員が要求を提出した。'],
    ['3 · 2|2 Mar|3月2日','又提出一份临时办法。|New provisional terms arrive.|さらに臨時案を提出した。'],
    ['3 · 6|6 Mar|3月6日','参政会已有决议。|The council adopts a resolution.|参政会の決議が出た。'],
    ['3 · 18|18 Mar|3月18日','现在才读到这篇党内指示。|This internal Party directive is now in hand.|この党内向けの指示が届く。']
   ],
   cables:[
    [0,'第一份|First set|第一組','一月二十日谈话里的十二条，二月十五日以中共参政员名义再提。|The demands in the statement of 20 January were resubmitted on 15 February by Communist councillors.|一月二十日の談話の十二項目を二月十五日に共産党参政員の名で再提出。','这一份送交国民参政会，第四条要求恢复叶挺自由。|Addressed to the People’s Political Council. Point four calls for Ye Ting’s release.|国民参政会宛て。第四項は葉挺の釈放を求めた。'],
    [1,'第二份|Second set|第二組','据注〔6〕，又提了十二条。三月二日另一封信写明，临时办法如得结果和明确保证，董必武、邓颖超将亲往报到。|Note 6 records twelve new points. A separate letter dated 2 March says Dong Biwu and Deng Yingchao would attend in person given a settlement and explicit guarantees.|注〔6〕は新たな十二項目を記す。三月二日付の別の書簡では、臨時案に決着がつき明確な保証があれば董必武と鄧穎超が直接出向くとした。','这一份交国民党政府，第四条变成停止对《新华日报》的压迫。|Addressed to the Kuomintang government. Point four now calls for an end to pressure on Xinhua Daily.|国民党政府宛て。第四項が『新華日報』への圧迫停止に変わった。'],
    [2,'参政会|Council|参政会','据编注，决议攻击中共参政员因抗议皖南事变拒绝出席。|The later note says the resolution attacked the Communist boycott over southern Anhui.|後の注によれば決議は皖南事件に抗議する共産党参政員の欠席を非難した。','这是编注对三月六日的记载，书里没有附整份会议记录。|This is the note’s account of 6 March. The full minutes are not attached.|三月六日の出来事を後の注から記した。会議録の全体は付いていない。'],
    [3,'党内总结|Assessment|党内総括','本文把拒绝出席同十二条、抗议运动并列。|Mao groups refusal to attend with the demands and protests.|本文は欠席を十二項目と抗議運動に並べている。','回看前两次交涉，缺席本身也在传达一种态度。|Against the background of both exchanges, the empty seat itself conveys a position.|二度の交渉を振り返れば空席自体が意思を伝えている。']
   ],
   future:'当天的卷宗先留空。把日期拨到下一件，看看有没有新的交涉。|Keep this space open. Advance the date to check the next exchange.|その日の欄はまだ空白。日付を進めて次の交渉を調べる。'}},
 'v2-40':{title:'一项政策下到地方|A county office applies the policy|県に届いた方針',
  prompt:'县里预备议事，送来两名乡绅的情况单。头一行都写有田收租。先照这行字办，再把各人做过的事读完。|Two reports on local gentry reach a county office preparing a consultation. Both begin “Owns land and collects rent”. Work from that line alone, then open the full records.|県の協議を前に郷紳二人の資料が届く。冒頭は二人とも「土地をもち小作料を取る」。まずこの一行だけで扱い、次に各人の行動を読む。',
  model:true,
  board:{kind:'contact',
   face:'farm',
   heading:'县里请人议事|County consultation|県の協議',
   names:['甲 · 收租|A · takes rent|甲・小作料収入','乙 · 收租|B · takes rent|乙・小作料収入'],
   business:['只看家业|Property only|家産だけ','翻到背面|Read the record|裏面を読む'],
   rows:[
    [
     ['地主|Landlord|地主','若只凭收租一条，两个人都排除在外，连下面那件事也无人去问。|Excluding both on grounds of rent leaves their conduct unexamined.|小作料だけを理由に二人を外せば、行動を尋ねる機会もない。'],
     ['可接洽|Approach|協議の余地','设甲赞成抗日，也肯同农民代表议事。按总结里所作的区别，不能将他同最反动的大地主等量齐观。|Suppose A supports resistance and will confer with peasant delegates. The assessment distinguishes such gentry from the most reactionary large landlords.|甲は抗日を支持し、農民代表と話し合うとする。総括では最も反動的な大地主と区別する。']
    ],
    [
     ['地主|Landlord|地主','只凭这一行，也看不出他对地方团体的态度。|This line gives no clue to B’s attitude to local groups.|この一行からは地元の団体への態度はわからない。'],
     ['另行查明|Examine conduct|別に確認','设乙阻挠抗日团体开会。要查明此事，不能拿收租一条当证据。读第八条，再看政权让哪些人参加。|Suppose B obstructs a resistance meeting. Verify that conduct separately. Rent is no evidence of it. Read point eight on participation in government.|乙は抗日団体の集会を妨げたとする。その行動を別に確かめる。小作料は証拠にならない。第八項で政権への参加者も見よう。']
    ]
   ]}},
} // end of volume 2
