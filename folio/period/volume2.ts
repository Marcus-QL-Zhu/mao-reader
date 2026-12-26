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
    ['散会后私下说|Tell a friend later|散会後に友人だけに言う',2,'熟人也说漏了一家。写名册的人已走了。|Your friend agrees. The clerk has gone home.|知人も漏れに気づいていた。書いた本人は帰った。','设无人转告。两个人都晓得错了，仓前照读的还是旧册。|Suppose neither passes it on. Two people know, but the old list is read at the door.|二人とも伝えなかったとする。二人が知っていても、倉の前で読み上げるのは元の名簿だ。'],
    ['顾情面不提|Spare a colleague|顔を立てて黙る',0,'老同事不至于当众难堪。|An old colleague is spared embarrassment.|古い仲間は恥をかかずにすむ。','同事连补写的机会也没有。被漏掉的一家得自己跑来说明。读到本文第八种，记着这家人。|Your colleague loses the chance to correct it. The family must come and argue its own case. Keep them in mind at the eighth example.|仲間は直す機会を失う。漏れた家の人がわざわざ申し出に来る。この一家を思い浮かべて第八の例を読む。']
   ]}},
 'v2-04':{title:'合作消息见报以后|After the alliance made the papers|国共合作が紙面に出たあと',
  prompt:'九月二十九日，工会里来了人，要借报纸抄两党的共同纲领。把桌上四张剪条逐张核过，看看今天能交给来人哪几张。|29 September. A visitor from a trade union wants to copy the two parties’ joint programme from your paper. Check four slips against the record. Which can go home with the visitor today?|九月二十九日、労働組合の人が両党の共同綱領を新聞から写しに来た。机の上の四枚を照合して、今日渡せるものを確かめる。',
  model:true,
  more:[
   [3,'七月交稿，九月见报|July copy, September release|七月に渡し、九月に発表','九月二十二日和二十三日']
  ],
  board:{kind:'sorting',
   clues:['七月交去，九月二十二日中央社发出。|Submitted in July and released by the Central News Agency on 22 September.|七月に提出、九月二十二日に中央通信社が発表。','次日中央社又发一篇谈话。|Another statement crossed the wire the next day.|翌日、談話も配信された。','工会要抄一份由两党共同认可的文件。桌上只有各自的两份。|The union wants a joint programme. You only have separate statements.|組合が求めるのは両党が認めた綱領。机には別々の発表が二つ。','宣言上有两党，工会还等着在厂里公开活动。|Two parties appear in the news. The union is still waiting to organize openly.|発表には両党が登場する。組合は工場での公開活動を待っている。'],
   heading:'报馆剪存　九月|September cuttings|九月の切り抜き',
   bins:['已发表|In print|発表済み','仍待办|Still pending|未実現'],
   notes:[
    [0,'中共宣言|CPC declaration|共産党の宣言','七月十五日交国民党，中央通讯社到九月二十二日才发表。|Handed to the Kuomintang on 15 July. Its Central News Agency released it on 22 September.|七月十五日に国民党に渡した。中央通信社の発表は九月二十二日。'],
    [0,'蒋介石谈话|Chiang’s statement|蒋介石の談話','九月二十三日发表。照毛泽东的解读，谈话承认了共产党的合法地位。|Published on 23 September. Mao read it as recognition of the Communist Party’s legal status.|九月二十三日発表。毛沢東は共産党の合法的地位を認めたと読んだ。'],
    [1,'共同纲领|Joint programme|共同綱領','一方的宣言可以抄到。两党共同承认、正式公布的纲领，本文说还没有。|You can copy one party’s declaration. The article reports no formal publication of a programme endorsed by both.|一方の宣言は写せる。両党が認め、正式に公布した綱領はまだないと本文にある。'],
    [1,'工农参加|Workers and farmers|労働者と農民の参加','照本文所说，两党合作还没有把广大的工人农民组织起来。|The article says cooperation between the two parties has yet to bring workers and peasants into the movement on a large scale.|本文では両党の合作が広く労働者と農民を組織するまでに至っていないとする。']
   ],
   result:'原要抄一份共同纲领，带走的却是两份各自发表的文件。两党合作到了哪一步，正好从这里看。|The visitor came for a joint programme and leaves with two separate statements. That gap measures how far cooperation has gone.|共同綱領を写しに来て、持ち帰るのは別々の発表二枚。そこに合作の到達点が見える。'}},
 'v2-10':{title:'同一个词，两国的责任|One word, different obligations|同じ言葉、二つの国での責任',
  prompt:'在中国和日本的两份读书笔记上，各写了一个“国际主义”。把两页并排，先看谁的军队越过了国界，再看作者要两国的共产党人各尽什么责任。|Two readers, one in China and one in Japan, have both written “internationalism.” Open their notebooks together. Start with whose army crossed the border, then compare what Mao asks of Communists in each country.|中国と日本、二人の読書ノートに同じ「国際主義」の字がある。二冊を並べ、どちらの軍隊が国境を越えたか、毛沢東が両国の共産党員に何を求めたかを読み比べる。',
  model:true,
  board:{kind:'pairing',
   heading:'国际主义|Internationalism|国際主義',
   sides:['中国 · 被侵略的一方|China · under invasion|中国　侵略を受ける側','日本 · 发动侵略的一方|Japan · invading power|日本　侵略する側'],
   lenses:[
    ['战争的方向|Invasion|戦争の方向','一九三八年，日本军队在中国作战。中国各地的人逃难、抵抗。|In 1938 Japanese forces are fighting in China. People flee or resist in towns and villages across China.|一九三八年、日本軍は中国で戦っている。中国各地で人々は逃れ、あるいは抵抗していた。','下令进攻的是本国政府，开去中国的是本国军队。|Your own government orders the advance. Your own country’s troops go to China.|中国に進攻するのは自国の軍隊で、命じるのも自国の政府だ。','把“本国”二字换一面看，赞成本国政府作战，意思恰好相反。|Change the country meant by “our own” and support for its war effort changes meaning.|「自国」が指す国を入れ替えると、自国の戦争を支持することの意味が逆になる。'],
    ['作者的主张|Mao’s argument|著者の主張','为本国抵抗侵略，作者说这就尽了国际主义的责任。|Mao argues that defending China against invasion fulfils an international duty.|中国を侵略から守ることで国際主義の責任を果たすと説く。','作者希望日本共产党人反对本国的侵略，使这场战争归于失败。|He wants Japanese Communists to oppose their own country’s invasion and work for its defeat.|日本の共産党員には、自国の侵略戦争に反対し、それを敗北に導くことを求める。','去年纲领里还提到朝鲜和日本的工农。作者把日本军队和日本人民分开写了。|Last year’s programme also named workers and peasants in Korea and Japan. Mao distinguishes Japan’s army from its people.|前年の綱領には朝鮮と日本の労働者や農民も出てくる。日本軍と日本の人々を書き分けている。']
   ]}},
 'v2-11':{title:'一纸公文的去处|Where the file goes next|決裁に回す一通の文書',
  prompt:'一九三八年，国共两党正在合作。桌上有两件公事。你管发文，试一试一律送批，或由本方径办，看看各耽误了什么。|In 1938 the Kuomintang and the Communists are cooperating. Two files await dispatch. Try sending each for prior approval, then try acting independently.|一九三八年、国共両党は合作中だ。発送する文書が二通ある。両方とも事前承認に回す場合と、自分たちで処理する場合を試す。',
  model:true,
  board:{kind:'contact',
   heading:'两件公事|Two files|二件の公務',
   face:'pass',
   names:['更改正式番号|Change a designation|部隊の正式な番号変更','召集边区议会|Convene an assembly|辺区議会の招集'],
   business:['先送国民党批准|Seek KMT approval|国民党の承認を待つ','本方径办|Act independently|独自に処理'],
   rows:[
    [
     ['先报|Request first|先に上申','从三个师的番号改成三个军的番号，要别家也照此承认。作者把这件列入先报后办。|Changing the official designation from three divisions to three corps needs recognition from the other side. Mao would seek approval first.|三個師団を三個軍の番号に変えるには相手側の承認も要る。著者は先に申し出る例に挙げた。'],
     ['两本名册|Two rolls|名簿が二通り','本方公文改了，另一方还照旧名册办事。改番号的目的达不到。|Your copy changes. The other office may still use its old list. The new designation has no common force.|こちらの公文書だけを直しても、相手は元の名簿を使い続けるかもしれない。番号がそろわない。']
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
      '十二日上海华界沦陷，租界成了“孤岛”。这两枚菱形只记城里失守，四围各县的情形要另查。|On the 12th the Chinese districts of Shanghai fell. The foreign concessions became an isolated enclave. The two diamonds say nothing about the surrounding counties.|十二日に上海の中国側管轄地が陥落し、租界は「孤島」となった。二つの菱は市街だけを示す。周囲の県は別に調べる必要がある。'
     ],
     [
      ['japan','japan'],
      '蓝菱形仍标两城。红栏所说的事不限于两城。|Blue diamonds still mark the two cities. The proposal in red reaches beyond them.|青い菱形は両都市。赤い欄の提案は両都市に限らない。',
      '同一天的延安报告说，民众运动有了进展，统制民众的政策却还没有根本改变。两城失守的战报，量不出各地人能不能结社参加抗战。|That day in Yan’an, Mao reported some progress in popular movements but no basic change in restrictions. A city’s fall cannot tell us whether people elsewhere can organize to resist.|同日の延安での報告は、民衆運動が一歩進む一方、統制政策に根本的な変化はないとした。都市の陥落だけでは各地で人々が団結して抗戦に加われるかはわからない。'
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
 'v2-12':{title:'同省的两块地盘|Two centres of power in Hunan|一省に並び立つ二つの勢力',
  prompt:'一九三八年讲到从前军阀的地盘。把日历退回一九二六年六月，循湘江找长沙、衡阳两处。先把省名写上，再把各处能调兵、能发号令的人写上。|In 1938 Mao looks back at the warlords. Turn to June 1926. Find Changsha and Hengyang along the Xiang River. Mark the province first, then the men who could give orders in each place.|一九三八年に著者が振り返った軍閥の割拠。一九二六年六月に戻って湘江沿いの長沙と衡陽を探す。省名を記し、次にそれぞれの土地で命令を出せた人物を記す。',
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
      '七月中旬长沙已开欢迎北伐军的大会。两城同在北伐军一方，乡间政权怎样，还须另读湖南农运的调查。|By mid-July Changsha was welcoming the expedition. Both cities are on the same side. For village authority we need the Hunan investigation as well.|七月中旬、長沙では北伐軍の歓迎大会が開かれた。両市は同じ側になったが、村の権力は湖南農民運動の調査も読んで確かめたい。'
     ]
    ]
   ],
   map:['jun26','wu']}},
 'v2-13':{title:'谁先上街，谁接着来|Who first took to the streets?|街頭に立った人、後に続いた人',
  prompt:'给五四二十周年的展览写图说。先把北京学生放回五月四日的街头，再添工人、商人和农民。末一栏记一九三九年的判断，不能拿来作当日点名册。|Write captions for a twentieth-anniversary exhibition. Put the students back on the streets of Beijing, then add workers, merchants and peasants. The last caption gives Mao’s judgement in 1939. It cannot serve as the roll for 4 May.|五・四運動二十周年の展示に説明をつける。まず北京の学生を五月四日の街頭に戻し、労働者、商人、農民を加える。最後の段は一九三九年の評価。当日の参加者名簿とは区別する。',
  more:[
   [6,'北京街头到六月以后|From Beijing to the June protests|北京の街頭から六月以降へ','北京学生游行示威']
  ],
  board:{kind:'roster',
   heading:'五四纪念展|May Fourth exhibition|五・四記念展',
   lists:['1919 · 5 · 4　北京|4 May 1919 · Beijing|一九一九年五月四日　北京','六月以后参加的各方举例|Examples of wider participation in June|六月に広がった参加の例','1939　作者所说的根本力量|1939 · Mao’s fundamental forces|一九三九年　著者のいう根本の力'],
   cards:[
    ['北京学生|Beijing students|北京の学生','巴黎和会上山东权益的处置，激起学生抗议。正文把知识分子列为首先觉悟的人。|Students protested the settlement of Shandong’s fate at Paris. Mao calls intellectuals the first to awaken.|パリ講和会議での山東権益の処理に学生たちが抗議した。本文では知識人が先に目覚めたとする。',1],
    ['工人|Workers|労働者','工人的名字在后两栏都出现。参加运动是一件事，作者给他们的政治地位又是一件事。|Workers appear twice. Their participation and the political role Mao assigns them are separate claims.|二つの欄に名が出る。参加した事実と、著者が与えた政治的な位置づけは別の事柄だ。',6],
    ['商人|Merchants|商人','商人参加，运动的范围扩大了。本文列工农兵学商，另提工农两项。|Merchants joined as the movement spread. The article lists a wide coalition, then singles out workers and peasants.|商人も加わって運動が広がった。本文は幅広い参加者を列挙し、さらに労働者と農民を取り出す。',2],
    ['农民|Peasants|農民','作者把农民列入民主革命的根本力量。不能据此添写当天北京游行的名单。|Mao sees peasants as fundamental to the democratic revolution. This does not put them on the Beijing march that day.|民主革命の根本の力に農民を挙げている。それを根拠に当日の北京の行進に書き加えることはできない。',4]
   ],
   finish:'第一行记发端，末一行论革命靠谁。两行隔着二十年。|The first caption identifies a beginning. The last is an argument about who could carry a revolution, twenty years later.|一段目は始まりの記録、最終段は革命を誰が担うかの議論。間に二十年がある。'}},
 'v2-14':{title:'纪念会散场|The week after the rally|記念集会が終わったら',
  prompt:'延安五四纪念会散了。你从外地来求学，下一星期有三天空闲。替自己排个日程。去过一处记一笔，同那里的人办了件事，再记一笔。|The May Fourth rally in Yan’an is over. You came here to study. Plan three free days next week. Keep separate notes of places visited and work done with the people there.|延安の五・四記念集会が終わった。学びに来たあなたには来週三日空きがある。訪ねた先と、そこで誰かと一緒にした仕事を分けて記す。',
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
   verdict:['三个地方都到了。若照讲演中说的“结合”二字来查，日记里还找不出一道办的事。|Three places visited. The diary still has no example of the joint work Mao asks for.|三か所を訪ねた。講演のいう「結びつき」に当たる共同作業はまだ日記に見つからない。','这一星期同一方面的人办了事。多跑一次地方，未必多结一层关系。|You have worked with one group. An extra visit need not make a new connection.|一方の人々と一緒に仕事をした。訪問を増やすだけで新たな関係ができるとは限らない。','同工人、同农民一道办的事各有一件。把它同原文所说延安青年开荒的事对读。一个星期还看不出往来能否长久。|You have worked with both workers and farmers. Compare it with the land reclamation in the speech. A week cannot tell us which ties will last.|労働者とも農民とも仕事をした。講演の延安の青年の開墾と読み比べたい。一週間で関係の長続きまではわからない。']}},
 'v2-15':{title:'两个“和”字|Two meanings of peace|二つの「和」',
  prompt:'校样上两个“和”字，一个要反对，一个要争取。排字时落了两行。先补年月，再补谈判的两方。|One proof rejects peace and the other seeks it. Two lines of type have gone missing. Restore the dates, then the parties to the talks.|校正刷りに「和」の字が二つ。一方は反対し、もう一方は求めている。抜けた年月と交渉の両当事者を順に戻す。',
  board:{kind:'restore',
    compare:['同是一个和字，两张校样都缺交涉的对象。|The word is the same. Neither proof tells you who is across the table.|同じ和の字でも、交渉相手がまだ見えない。','六年过去。先后有了，两张桌上各坐着谁还空着。|Six years apart. We know when, but the chairs are still empty.|六年の隔たりがある。前後はわかるが席は空白だ。','外敌与内战的区别已显出来。把时间补上，看战事变在何处。|The distinction between invasion and civil conflict is visible. Restore the dates to see the change.|外からの侵略と内戦の違いが見えた。日時を戻して戦局の変わり目を見よう。','前一次还在抵抗日本的进攻。后一次日本已经投降，要避免的是国共内战。点开另一卷的谈判记录，还能看见协议和战事同时存在。|First came a war against invasion. By the second date Japan had surrendered and the aim was to avert civil war. Volume IV describes an agreement and fighting at the same time.|一方は日本の侵攻に抵抗する時期。もう一方は日本が降伏し、国共内戦を避けようとする時期。第四巻では協定と戦闘が並ぶ。'],
   heading:'两张校样|Two proofs|校正刷り二枚',
   keys:['补年月|Restore dates|年月を戻す','补双方|Name the parties|当事者を戻す'],
   pages:[
    ['反对求和|Reject a call for peace|講和に反対','1939 · 6|June 1939|一九三九年六月','中国与侵华日军一方|China and the invading Japanese power|中国と侵略を進める日本','在本文里，作者认为这时求和将走到对日投降。|Mao argues that making peace now would lead to surrender to Japan.|このときの和平は日本への降伏につながると著者は論じた。'],
    ['争取和平|Work for peace|平和を求める','1945 · 10|October 1945|一九四五年十月','重庆谈判中的国共两党|Kuomintang and Communists in Chongqing|重慶で交渉する国共両党','抗战胜利以后，签了协议，国内的战事却没有就此停下。|After Japan’s defeat an agreement was signed, but fighting inside China continued.|日本の敗戦後、協定は結ばれたが、国内の戦闘は続いた。']
   ]}},
 'v2-16':{title:'平江案卷缺的几页|The missing pages of the Pingjiang file|平江事件の記録にないもの',
  prompt:'八月一日，延安开追悼会。手里的材料有当天的演说，也有后来加的注释。替平江死者立一宗案卷，遇到只有指控、还没有原件的地方，留个空。|At the memorial in Yan’an on 1 August, compile a file for the dead at Pingjiang. The speech and a later note are in front of you. Leave space where an allegation has no accompanying document.|八月一日、延安での追悼会。平江で亡くなった人々の記録を作る。当日の演説と後年の注を分け、告発だけで原文書のない所は空けておく。',
  more:[
   [6,'后来编注所指的命令|The order named in the later note|後の注が挙げた命令','蒋介石的秘密命令']
  ],
  board:{kind:'sorting',
   clues:['会上点了涂正坤、罗梓铭两个人的名字。|Tu Zhengkun and Luo Ziming are named at the memorial.|追悼会で塗正坤と羅梓銘の名を挙げた。','讲演人说军队奉命，背后还有指使的人。|The speaker charges that others gave the soldiers their orders.|演説者は軍に命じた者がいると指摘した。','篇末注〔1〕列出人数、地名、部队番号。|Note 1 supplies a count, place and army designation.|篇末の注〔1〕に人数、地名、部隊番号がある。','要找签发人和签发字样，手里只有别人的转述。|You want the signature and wording. All you have is an account of them.|署名と文言を求めても伝聞しかない。','追悼会上还在追问，案子有法官过问没有。|The speaker is still asking if a judge has taken up the case.|追悼会で裁判官が取り上げたかなお尋ねている。'],
   heading:'六月十二日至八月一日|12 June to 1 August|六月十二日から八月一日',
   bins:['讲演所述|Speech|演説での記述','后来编注|Later annotation|後年の注','缺原件或答复|Documents outstanding|原本・回答なし'],
   notes:[
    [0,'遇难者|The dead|犠牲者','文中举涂正坤、罗梓铭，地点在湖南平江的新四军通讯处。|The speech names Tu Zhengkun and Luo Ziming at the New Fourth Army liaison office in Pingjiang, Hunan.|演説は湖南平江の新四軍連絡所の塗正坤と羅梓銘らを挙げる。'],
    [0,'会场的指控|Allegation|演説の告発','毛泽东把矛头指向他所说的反动派，并指控他们听命于日本和汪精卫。|Mao accuses those he calls reactionaries of acting on orders from Japan and Wang Jingwei.|著者は自分が反動派と呼ぶ者が日本と汪精衛の命に従ったと非難した。'],
    [1,'注中人名|Name in the note|注の人名','注〔1〕说嘉义镇六人遇害，把命令归于蒋介石，指明国民党第二十七集团军。|Note 1 records six deaths in Jiayi, attributes the order to Chiang Kai-shek and names the Kuomintang’s 27th Army Group.|注〔1〕は嘉義鎮の死者を六人、命令を蒋介石によるものとし、国民党第二十七集団軍を挙げる。'],
    [2,'命令原件|Order itself|命令書原本','本篇没有附命令原件。事后编注同当时签发的命令须分开。|The order itself is not attached. A later note and a signed order are different records.|命令書の原本は添えられていない。後年の注と当時の命令書は分ける。'],
    [2,'调查与处理|Inquiry and ruling|調査と処分','演说人说到八月一日仍未见法官过问。这里没有可填的判决。|The speaker says he has seen no judicial inquiry by 1 August. No verdict is supplied.|演説では八月一日まで裁判官が取り上げた形跡がないという。判決は載っていない。']
   ],
   result:'抗日的军人在后方遇害。讲演人追问的是同在一个抗战阵线里，出了这样的事，法律为什么管不到。|Men fighting Japan were killed in the rear. Mao asks why the law failed to reach a killing within the united front.|抗日軍の人々が後方で殺された。同じ抗日戦線で起きた事件になぜ法の手が届かないのか。これが演説での追及だった。'}},
 'v2-17':{title:'记者截稿以前|Before the correspondent files|記者の締め切りまで',
  prompt:'九月一日，替《新华日报》整理一次谈话。协定已经签字。你动笔说中国的战局进到了相持，须把答话中两个“条件”一并发去。试删其一，看哪句话失了根据。|1 September. Prepare an interview for Xinhua Daily. The pact has been signed. Try reporting a strategic stalemate in China with one of the two conditions in the answer left out.|九月一日、『新華日報』の談話を整理する。条約の調印は済んだ。中国の戦局が戦略的対峙の段階に入ったと打電するとき、答えの二条件を一つずつ抜いてみる。',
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
  prompt:'三位记者问，既要统一，边区政府可否撤销。你替外地来的教员办一张证明，又替农家递一份保地的呈文。试着收掉一枚印，再看前一年布告上还有谁署名。|Three reporters ask if unity requires abolishing the Border Region government. A visiting teacher needs a permit and a farm family seeks protection for its land. Remove one seal and check who else signed last year’s notice.|記者三人が、統一するなら辺区政府を廃止すべきかと尋ねた。外から来た教師の証明書と農家の土地保護の願いを扱う。印を一つ外し、前年の布告のもう一人の発行者を確かめる。',
  model:true,
  externals:[['v2-07',1,'第一条保护的土地|Land covered by clause one|第一条が保護する土地','属于边区管辖地域内']],
  compare:['v2-07',3,'两机关都可出具的证明|Who can issue a certificate|どちらも発給できる証明書','本府或本处同意'],
  board:{kind:'contact',
   heading:'两枚印的布告|A notice with two seals|二つの印の布告',
   face:'pass',
   names:['外来教员|Visiting teacher|外来の教師','分过地的农家|Farm family|分配を受けた農家'],
   business:['两印都在|Both offices|両機関あり','撤政府一印|Remove the civil seal|政府の印を外す','两处俱撤|Remove both|両方を外す'],
   rows:[
    [
     ['有处可投|Receivable|提出先あり','到边区停留活动，布告第三条要有边区政府或八路军后方留守处的同意和证明。|To stay and work, clause three requires consent and a certificate from the government or the Eighth Route Army’s rear headquarters.|滞在して働くには第三条により辺区政府または八路軍後方留守処の同意と証明が要る。'],
     ['另有一处|One remains|別の窓口あり','布告用的是“或”字。尚可到留守处去申请，并非一定能获准。|The notice says “or”. The teacher can still apply at rear headquarters, with no guarantee of approval.|布告は「または」と書く。留守処にも申請できるが、許可が下りるとは限らない。'],
     ['无原收件处|No listed office|宛先なし','两处全撤又不指定接办处，照这张布告找不到发证明的人。|Without a successor, neither issuer named in the notice is available.|引継先を決めなければ、布告にある発給先は一つも残らない。']
    ],
    [
     ['共同承诺|Joint pledge|共同の約束','设这户在国内和平开始时已属边区管辖，地已分过，第一条保护这一户的既得利益。|Assume the family lived under Border Region jurisdiction and had received land by the start of domestic peace. Clause one protects those gains.|国内和平が始まった時点で辺区の管轄下にあり、すでに土地を分けられた家とする。第一条はその既得権益を守る。'],
     ['手续待定|Procedure unclear|手続き未定','留守处也是署名人。撤销政府以后民事怎样交接，布告没说。|Rear headquarters also signed. The notice says nothing about transfer of civil claims after abolition.|留守処も発行者だ。政府廃止後の民事の引継ぎは書かれていない。'],
     ['呈文未投|Petition undelivered|未提出','经办的两个名字都划掉了。谈话中毛泽东主张保留边区，统一在抗战、团结和进步上。|Both names are gone. In the interview Mao argues for retaining the region and uniting around resistance, solidarity and progress.|二つの宛先が消えた。談話で毛沢東は辺区を残し、抗戦、団結、進歩で統一するよう求める。']
    ]
   ]}},
 'v2-19':{title:'波兰来电和中国报纸|Polish dispatches on a Chinese desk|ポーランド発の電報と中国の新聞',
  prompt:'九月二十八日，中国报纸在争论苏军进入波兰的事。把日期、作者辩护的理由、作者对中国的估计分别装袋。另有一页秘密议定书，放在案末，供今天的读者复查。|28 September. Chinese newspapers debate the Soviet entry into Poland. File the dates, Mao’s defence and his forecast for China separately. Keep a later archival comparison out of the day’s news.|九月二十八日、中国の紙面でソ連軍のポーランド侵攻が論じられる。日付、毛沢東の弁護、中国への見通しを別々に綴じる。後から照合できる外交文書は当日の記事と分ける。',
  references:[
   ['美国大屠杀纪念馆 · 波兰遭入侵|USHMM · Invasion of Poland|米国ホロコースト記念博物館・ポーランド侵攻','https://encyclopedia.ushmm.org/content/en/article/invasion-of-poland-fall-1939'],
   ['耶鲁大学文献库 · 秘密附加议定书|Yale Avalon Project · Secret Additional Protocol|イェール大学史料集・秘密追加議定書','https://avalon.law.yale.edu/20th_century/addsepro.asp']
  ],
  board:{kind:'sorting',
   clues:['九月一日波兰西部的战事和十七日东面的进兵。|War in western Poland on 1 September and the invasion from the east on the 17th.|九月一日のポーランド西部の戦闘と十七日の東からの侵攻。','著者说，苏军此举意在制止德国东进。|Mao says the Soviet move was meant to stop Germany advancing east.|著者はソ連軍の狙いをドイツの東進阻止とする。','诺蒙坎停战，作者估计援华的可能性增加。|After the Nomonhan ceasefire Mao sees greater scope for aid to China.|ノモンハン停戦後、対中援助の可能性は増すと見る。'],
   heading:'九月的剪报夹|September press file|九月の新聞綴り',
   bins:['事件|Events|出来事','作者的辩护|Mao’s defence|著者の弁護','对华估计|Forecast for China|中国への見通し'],
   notes:[
    [0,'德军、苏军|Two armies|ドイツ軍とソ連軍','九月一日德军侵入波兰。十七日苏军从东面侵入。日期可查页末资料。|German forces invaded Poland on 1 September. Soviet forces invaded from the east on the 17th. See the sources below.|九月一日にドイツ軍が、十七日にソ連軍が東からポーランドに侵攻した。日付は下の史料で確認できる。'],
    [1,'苏军的目的|Soviet motives|ソ連軍の目的','毛泽东称苏军要解放受压迫的民族，并制止德国东进。这是他给出的理由。本文没有波兰居民的证词。|Mao argues that Soviet forces aimed to free oppressed peoples and halt German expansion eastwards. The article gives no testimony from residents of Poland.|毛沢東は、被抑圧民族の解放とドイツの東進阻止を理由に挙げた。本文にポーランド住民の証言はない。'],
    [2,'中国的外援|Aid to China|中国への援助','有读者担心诺蒙坎停战后苏联不再援华。毛泽东估计援助可能增加。这一段没有列实际交付的物资。|Some feared Soviet aid might end after the Nomonhan ceasefire. Mao expected more scope for aid. There is no inventory of deliveries here.|ノモンハン停戦でソ連の援助が途絶えると心配する人に、著者は援助の可能性は増すと答えた。引渡しの明細はない。']
   ],
   result:'今日复查　八月二十三日的秘密附加议定书已谈到两国在波兰划分势力范围。本文没有给读者这份文件。把它同第二袋对读，苏军行动的动机须另作考察。|Archival check today · The secret protocol of 23 August already addressed a division of spheres in Poland. The article did not give readers this document. Compare it with the defence in the second file when weighing Soviet motives.|今の史料で照合　八月二十三日の秘密追加議定書は、すでにポーランドにおける勢力圏の分割に触れていた。本文には示されていない。二つ目の綴りと合わせてソ連の動機を考えたい。'}},
 'v2-20':{title:'一本给党内人看的刊物|A journal for Party members|党内に配る雑誌',
  prompt:'一九三九年十月，编一本党内刊物。新同志带来疑问，老支部也来约稿。纸只够先印两篇。编定以后，看看下一期欠谁一篇。|October 1939. A new member sends a question and an old branch requests an article. You have paper for two pieces in an internal journal. Print the issue and see who must wait.|一九三九年十月、党内誌を編集する。新しい党員から質問があり、古い支部も記事を求めてきた。紙は二篇分。どの原稿を次号に回すか決めよう。',
  model:true,
  more:[[6,'前线配合友军|Alongside allied troops|前線での友軍との協力','配合友军同敌人']],
  board:{kind:'docket',
   cap:2,
   full:'纸只够印这两篇。要换稿，先撤下一篇。|The paper will take just these two articles. Remove one before substituting another.|紙は二篇で尽きる。差し替えるには一篇下ろす。',
   minimum:2,
   heading:'《共产党人》试排目录|The Communist · trial contents|『共産党人』仮目次',
   done:'付印|In print|入稿',
   action:['印出这一期|Print this issue|今号を印刷','拆版重排|Reset the type|組み直す'],
   tasks:[
    ['给新支部的入门一课|First lesson for a new branch|新支部の入門講座','新党员读到，人数加多以后，组织还有许多地方要巩固。|New members see how much work remains after recruitment.|党員を増やした後も組織を固める仕事が残るとわかる。','新成立的支部还等着头一份材料。|New branches still lack their first reading.|発足した支部は最初の教材を待っている。'],
    ['老党员谈两次合作|Veterans on two alliances|古参党員が語る二度の合作','老经验同今天的环境摆在了一起。|Earlier experience is set beside present conditions.|以前の経験を今の状況と並べられた。','有些人还在套用内战时期的办法。|Members may still be relying on habits from the civil war.|内戦期のやり方を持ち込む人の疑問が残る。'],
    ['前线来信与本地工作|A front-line letter and local work|前線の便りと地元の仕事','前线配合友军抗日，后方发展新组织，两种事情都入了稿。|Fighting alongside allied forces and building new branches both find a place.|友軍と協力して日本軍と戦う前線と、組織をつくる後方の両方が載った。','读者只见内部的事，同友军合作的难处留在版外。|The difficulty of working with allied armies stays off the page.|友軍と協力する難しさは紙面から漏れた。']
   ],
   record:'目录是试排的。发刊词把大批新党员和老组织并提。党大了，所处的环境也变了，刊物得同时给两头的人看。|The contents are imagined. The foreword puts new members and old organizations side by side. The Party and the world around it have changed. Both groups need the journal.|目次は試案。発刊の辞は多数の新入党員と旧来の組織を並べる。党の規模も環境も変わり、雑誌は両方の読者に応える必要があった。'}},
 'v2-21':{title:'战线以外的另一层|A second layer beyond the front|戦線の外にもう一枚',
  prompt:'十月十日。把武汉、重庆标在一张图上。先照军队的占驻看，再换一张透明纸，顺着本文头两条把日本企图达到的目的标出来。|10 October. Mark Wuhan and Chongqing. Locate the forces holding the two cities. On a second sheet trace the aims Mao attributes to Japan in the opening two points.|十月十日、武漢と重慶を記す。まず両市を押さえる軍を見てから、薄紙を重ね、本文の最初の二項で日本の狙いとされたことを記す。',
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
 'v2-24':{title:'祝词里的尺子|The test of friendship in a birthday tribute|祝辞に見る友の物差し',
  prompt:'十二月二十日，报纸上要登一篇祝词。照原来的次序读三段，拿三色笔分别记下，哪一句表示亲近，哪一句举出援助，哪一句下了判断。|20 December. A birthday tribute goes to press. Mark three passages in their original order. Distinguish the language of closeness, the aid cited and the conclusion drawn.|十二月二十日、紙面に祝辞を載せる。三段を原文の順に読み、親しさを表す言葉、援助の実例、そこから出した判断にそれぞれ色をつける。',
  more:[
   [8,'空军和物资|Air support and supplies|空軍と物資','空军和物资'],
   [11,'结语|Conclusion|結び','忠实的朋友']
  ],
  board:{kind:'margin',
   heading:'祝词的页边|In the margin|祝辞の余白',
   items:[
    [5,'朋友与弟兄|Friends and brothers|友と兄弟','前一段说有人口头称友。这一句把亲疏之情写在纸上。|The preceding paragraph challenges professions of friendship. This one appeals to kinship.|前段は口先の友を疑った。ここで身内のような近しさを書く。'],
    [8,'援助的种类|Kinds of aid|援助の種類','空军，物资，两项可以另查。要证明“只有”，还得查同期别国怎样做。|Air support and supplies can be checked. The word “alone” also requires evidence about other governments.|空軍と物資は調べられる。「だけ」を確かめるには、同じ時期の他国の行動も必要だ。'],
    [11,'作者的判断|The judgement|著者の判断','忠实的朋友，是祝寿人对斯大林的评语。|“Faithful friend” is the tribute writer’s verdict on Stalin.|「誠実な友」は祝辞を寄せた側のスターリン評だ。']
   ],
   finish:'颜色合在一页，能看出作者怎样从抗战中求援的处境，写到个人的友谊。要算援助账，手头仍缺日期、数量和交付记录。|Together the markings show how a wartime need for help becomes a claim about personal friendship. For an account of aid we still lack dates, quantities and receipts.|色を重ねると、戦時の援助の必要から個人への友情へと進む筆運びが見える。援助の集計には日付、数量、受領記録がまだ要る。'}},
 'v2-25':{title:'见过一面，写过几封信|One meeting, many letters, one reply|一度の面会と手紙の往来',
  prompt:'整理白求恩的纪念文字。先读从前线回来的人怎样说，再查两人见过几面。把去信和回信各排一行。到末了，有一栏只能空着。|Put together the record of Bethune. Read what people returning from the front said, then check how often the two men met. Trace letters in each direction. One box must stay empty.|ベチューンをしのぶ文章をたどる。前線から戻った人の話を読み、二人が会った回数を確かめる。来信と返事を別の行に記すと、一欄だけ空白が残る。',
  more:[
   [1,'从前线回来的人|Those who came back|前線から戻った人','从前线回来的人']
  ],
  board:{kind:'post'}},
 'v2-26':{title:'共和国的三张凭据|Three certificates for a future republic|共和国の三枚の証書',
  prompt:'一九四〇年一月。照文章设想的共和国，试填三张凭据。盖印以前先读清栏名。给大银行填所有人，给规模大到私人办不了的铁路填经管人，给农家填地权人。|January 1940. Try three certificates for the republic envisaged in the essay. Check the field on each. A bank needs an owner, a railway too large for private enterprise needs an operator, a farm a title holder.|一九四〇年一月、論文が構想した共和国の証書を三枚試しに埋める。大銀行は所有者、私営の手に余る鉄道は経営者、農家は土地の所有者を確かめてから押印する。',
  model:true,
  board:{kind:'deeds',
   heading:'一九四〇年 · 设想|1940 · proposal|一九四〇年の構想',
   field:'拟交给|Assign to|記入先',
   issuers:['国家|State|国家','农户|Farm family|農家','私人公司|Private firm|私企業'],
   items:[
    ['大银行 · 产权|Large bank · owner|大銀行・所有者',1,'原文一开头就把大银行列入国家所有。|Large banks are explicitly listed as state property.|大銀行は冒頭で国有と明記する。','同段又准许一定范围的私营生产，不能据此把街上每家小铺也收归国有。|The paragraph still allows private production within limits. It does not nationalize every small shop.|同じ段で一定の私営生産を認める。町の小店まで国有とするわけではない。'],
    ['铁路 · 经管|Railway · operator|鉄道・経営者',1,'这里取规模大到私人办不了的一条铁路。所引宣言说由国家经营管理。|Assume a railway beyond private capacity. The declaration quoted calls for state operation and management.|私人の手に余る規模の鉄道を仮定する。引用した宣言は国が経営管理するとした。','这一栏问谁经管。作者借国民党一大宣言说明节制资本。|This field concerns management. Mao cites the first Kuomintang congress on regulating capital.|ここで問うのは経営。資本の節制を国民党第一回大会の宣言から説明している。'],
    ['分得的田 · 地权|Allotted plot · owner|分配された田・所有者',2,'把地分给无地少地农民，成为农民私产，是下一段的主张。|The next paragraph proposes giving landless and land-poor peasants title as private owners.|次の段は、土地のない、あるいは少ない農民に分けて私有地にすると提案する。','合作经营有了可能，土地凭据上并没有因此改填国家。三张都是战时提出的设想。|Cooperation becomes possible without substituting the state on the title. All three slips describe wartime proposals.|協同経営が可能になっても名義は国に替わらない。三枚とも戦時の構想だ。']
   ]}},
 'v2-27':{title:'二月一日开会以前|Preparing the 1 February meeting|二月一日の大会まで',
  prompt:'一月二十八日收到党内通知。先把会期和要请的人记在簿上。到了二月一日，再拿延安会场的讲话核一核。别处开会的日期，不可照抄延安的。|A Party circular arrives on 28 January. Note when to meet and whom to invite. Check the Yan’an speech on 1 February. Other localities have their own timetable.|一月二十八日に党内通知を受けた。日程と招く人を控えて、二月一日の延安の演説と照合する。各地の日付に延安の予定をそのまま写すわけにはいかない。',
  board:{kind:'dateline',
   heading:'大会筹备簿|Rally notebook|大会準備帳',
   dates:[
    ['1 月 28 日|28 Jan|1月28日','先收党内通知。|The internal notice arrives.|まず党内通知が届く。'],
    ['2 月 1 日|1 Feb|2月1日','延安各界开会。|Public meeting in Yan’an.|延安で各界が集まる。']
   ],
   cables:[
    [0,'延安会期|Yan’an date|延安の日程','延安定在二月一日，反对汪精卫的协定。|Yan’an sets 1 February for a rally against Wang Jingwei’s agreement.|延安では汪精衛の協定に反対する大会を二月一日とした。','写进日历的是预定日期。看下一篇才知道当天讲了些什么。|The diary gives a plan. The next article supplies the speech.|手帳に記したのは予定。実際の演説は次の篇で読める。'],
    [0,'各地通知|Other places|各地への通知','各地定在二月上旬或中旬，联络各界和国民党抗日派。|Elsewhere, organize in early or mid-February with local groups and Kuomintang members supporting resistance.|各地は二月上旬か中旬。各界と国民党の抗日派に連絡を取る。','一纸通知下去，不能据此填报各地已经到会的人数。|An instruction is no evidence of local attendance.|通知には各地で実際に何人集まったかは出ない。'],
    [1,'会场开头|Opening words|演説の冒頭','声讨汪精卫，团结一切抗日力量，反对反共顽固派。|Denounce Wang, unite all who resist Japan and oppose die-hard anti-Communists.|汪精衛を糾弾し、すべての抗日勢力を結集し、反共頑固派に反対する。','内部通知写明请谁来。公开讲话先说在场的人为何聚在这里。|The circular lists people to invite. The speech opens with why those present have gathered.|内部通知は招く相手、演説の冒頭は集まった理由を示す。']
   ],
   future:'会还没有开。留着这一栏，到了二月一日再看。|The meeting has yet to take place. Reopen this entry on 1 February.|大会はまだ開かれていない。二月一日にこの欄を開こう。'}},
 'v2-28':{title:'会场和收报处|At the rally and the telegraph office|大会場と電報の宛先',
  prompt:'延安大会还没有散，电报已经拟好。把几张名签放上去，看大会要反对谁、同谁合作，十点要求又请哪些人采纳。|The Yan’an rally is still in session. A telegram is ready. Add names to the record. Who comes under criticism, who is sought as an ally and who is asked to act on the ten demands?|延安の大会が続くうちに電報がまとまった。名札を加え、反対する相手、協力する相手、十項目を実行してほしい相手を見分ける。',
  board:{kind:'roster',
   heading:'二月一日 · 名签|Name slips · 1 February|二月一日・名札',
   lists:['讲话中反对|Opposed in the speech|演説で反対','讲话中团结|Sought as allies|団結の相手','电报请其采纳|Asked to act|採用を求める宛先'],
   cards:[
    ['汪精卫一派|Wang Jingwei’s group|汪精衛派','大会因声讨汪精卫而开。|The rally was called to denounce Wang.|汪精衛を糾弾するための大会だ。',1],
    ['国民党内反共顽固派|Die-hard anti-Communists in the KMT|国民党内の反共頑固派','讲话点名反对这一派。电报的抬头却广及各党各派。|The speech singles out this faction for opposition. The appeal itself addresses parties and groups across the country.|この派を名指しで批判する。一方、電報は各党各派に広く訴えた。',1],
    ['国民党内抗日派|KMT supporters of resistance|国民党の抗日派','在合作的范围之内，也在通电号召的各党各派之中。|They are prospective partners as well as part of the broad audience of the appeal.|協力相手でもあり、電報が呼びかける各党各派にも含まれる。',6],
    ['国民政府|National Government|国民政府','十点要求的开篇把政府列在第一位，后面才是各党各派、将士和同胞。|The telegram names the government first, then parties, troops and fellow citizens.|政府が電報の筆頭。続いて各党各派、将兵、同胞を挙げる。',4]
   ],
   finish:'上面是讲演中的分法，下面是通电的称呼，所取的几张名签只举例。以一党的党名概括党内各派，就解释不通那两条政策。|These slips illustrate how the speech distinguishes factions while the public wire addresses broad groups. A party label alone cannot account for both policies.|名札は一例。演説は党内の派を分け、電報は広く呼びかける。党名だけでは二つの方針を説明できない。'}},
 'v2-29':{title:'十条电文的收报簿|Ten demands on the telegraph desk|十項目の受信簿',
  prompt:'二月一日，延安大会拟了一封通电。你在收报处抄录，逐条试分给办事的各桌。第五条涉及被拘的人，第六条涉及衣食和医药。收文簿还得留一栏，记下尚待查证的事。|1 February. Copy the public wire from the Yan’an rally and route each demand by subject. Point five concerns detainees, point six food, clothing and medical care. Reserve one column for evidence still needed.|二月一日、延安の大会が起草した電報を受け付け、事項別に回す。第五項は拘束された人、第六項は衣食と医療。受信簿には、さらに確かめる事柄の欄も作る。',
  model:true,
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
   heading:'十条 · 办事桌为设例|Ten points · sample desks|十項目・仮の受付',
   desks:['政治主张|Policy|政治方針','法令与权益|Rights and law|法令と権利','前线给养|Front supplies|前線補給','调查与监察|Inquiry|調査監察'],
   lists:[
    ['讨汪|Denounce Wang|汪の糾弾',1,'汪精卫同日方订约，电文还指有暗中附和的人。|The wire cites Wang’s agreement with Japan and alleges hidden support.|汪精衛の対日協定と、ひそかに同調する者を挙げる。','政府下令，发动全国声讨。|A government call for national denunciation.|政府が全国に糾弾を呼びかける。','注〔1〕区分了香港公布的《要纲》和十二月三十日秘密签订的修订文本。暗中附和的指控须另查。|Note 1 distinguishes the outline published in Hong Kong from the revised agreement signed secretly on 30 December. Claims of covert support need separate evidence.|注〔1〕は香港で公表された要綱と十二月三十日に秘密裏に結ばれた修正版を区別する。ひそかな支持の有無は別に調べる。'],
    ['团结|Unity|団結',1,'有人把取消别的抗日力量叫作统一。|Some call for unity by dissolving other resistance forces.|他の抗日勢力の解消を統一と呼ぶ者がいる。','平等看待、接济地方抗日力量。|Support local resistance forces without discrimination.|地元の抗日勢力を公平に支える。','要看接济是否一样，须调各地领款、领物的单据。|Compare receipts for funds and supplies by region.|各地の金品の受領書を比べる。'],
    ['宪政|Constitution|憲政',2,'言论和党派活动受限制。|Speech and party activity face restrictions.|言論と政党活動に制限がある。','开放党禁，扶植舆论。|Lift bans on parties and foster public debate.|政党の禁を解き世論を育てる。','须把成文规定和报刊能否出版对照起来。|Compare written rules with what papers could publish.|規定と実際に発行できた紙面を比べる。'],
    ['磨擦|Clashes|衝突',4,'电文列举山西等地抗日阵营内部的冲突。|The wire lists conflicts within the resistance, including in Shanxi.|山西などでの抗日陣営内の衝突を列挙する。','追究责任，制止再犯。|Investigate responsibility and prevent repetition.|責任を追及し再発を防ぐ。','同地同日各方的报告要并看。|Seek reports from all sides for the same places and dates.|同じ日付、同じ場所の各側の記録が要る。'],
    ['青年|Youth|青年',2,'电称西安附近拘有七百余名进步青年。|The wire reports over 700 young progressives detained near Xi’an.|西安付近で進歩的な青年七百人余りが拘束されていると訴える。','撤销集中营，保护青年。|Close the camp and protect young people.|収容所を廃し、青年を保護する。','七百余是电文的数字。要逐人查名册、拘押和释放记录。|The figure comes from the wire. It needs checking against names, detention records and releases.|人数は電文による。名簿、拘束、釈放の記録と一人ずつ照合する。'],
    ['前线|Front|前線',3,'电称八路军、新四军等衣食单薄，医疗不足。|The Eighth Route and New Fourth Armies and others are said to lack clothes, food and care.|八路軍、新四軍などで衣食や医療が不足していると訴える。','补给有功军队，制止诬陷。|Supply the troops and curb false accusations.|軍の補給を充実させ、中傷を止める。','发出多少，送到多少，须对照两头的账。通电本身不是收据。|Match issues to receipts at the front. The appeal cannot tell us what arrived.|発送簿と現地の受領簿を突き合わせる。電文だけで到着数はわからない。'],
    ['特务机关|Secret services|特務機関',4,'电报指控这些机关把力量用在对内。|The wire accuses the agencies of turning against fellow citizens.|国内の人々を取り締まっていると非難する。','取缔、改组，把职责限定在对敌和汉奸。|Reorganize the agencies and limit their remit to the enemy and collaborators.|機関を改組し、任務を敵と対敵協力者に限る。','机构命令和具体案件分开查。|Check institutional orders separately from individual cases.|機関への命令と個別の事件は別々に調べる。'],
    ['贪污|Graft|汚職',4,'灾民难民的救济也有人借以发财。|The wire alleges profiteering even from relief funds.|被災者や難民の救済で私腹を肥やす者もいるという。','查禁贪污。|Act against corrupt officials.|汚職を取り締まる。','钱拨了，灾民有没有领到，要找放款簿，也要找领款人。|Check both the relief accounts and what families actually received.|支出簿と受給者の双方で確かめる。'],
    ['遗嘱|Sun’s will|孫文の遺訓',1,'文中说诵读《总理遗嘱》的人多，照办的少。|Many recite Sun Yat-sen’s testament, says the wire, but few act on it.|孫文の遺訓を唱える人は多いが、実行は少ないという。','依照唤起民众的主张办事。|Act on the call to arouse the people.|民衆を奮い立たせるという遺訓を実行する。','找得到诵读的记录，还要看团体能否开会。|Beyond ceremonial readings, could groups actually meet?|朗読の記録に加え、実際に団体が集会を開けたかを調べる。'],
    ['三民主义|Three Principles|三民主義',1,'电报把抗日、民主权利、百姓生活逐件列出。|Resistance, democratic rights and livelihoods are examined separately.|抗日、民主的権利、暮らしを別々に取り上げる。','重申实行三民主义，并有赏罚。|Reaffirm the Three Principles of the People and enforce them.|三民主義の実行を改めて命じ賞罰を設ける。','三项各有自己的凭据。一纸回电还看不出生活有没有改善。|Each needs its own evidence. A reply alone cannot establish better living conditions.|三項それぞれに根拠が要る。返電だけで暮らしの改善はわからない。']
   ]}},
 'v2-30':{title:'工厂的读报人|A reader on the factory floor|工場で新聞を読む人',
  prompt:'工歇的时候，《中国工人》传到你手里。读一读办报人的话，挑一件希望他改的事，退回一张意见条。可以自己添几句，留在手记里。|On a break you get hold of The Chinese Worker. Read the editor’s brief and send back a suggestion on paper. You can add a few words of your own to the journal.|休憩時間に『中国労働者』が回ってきた。紙面づくりについての文章を読み、直してほしい所を選んで意見を返す。自分の言葉も手記に残せる。',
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
 'v2-31':{title:'三个词写在一起|Three words set together|三つの言葉を並べる',
  prompt:'把二月和七月两篇放在一张桌上。给两篇都加上“抗战”“团结”“进步”三条眉签，分别查到一句话落到自己这一方，要办什么事。|Lay the February and July texts side by side. Use three index tabs to find what each asks of the writer’s own side.|二月と七月の文章を並べ、「抗戦」「団結」「進歩」の見出しをつける。それぞれ自分たちに何を求めるか読み比べる。',
  board:{kind:'pairing',
   heading:'一九四〇年|1940|一九四〇年',
   sides:['二月七日|7 February|二月七日','七月五日|5 July|七月五日'],
   lenses:[
    ['抗战|Resistance|抗戦','反对汪精卫同日本的协定。|Oppose Wang Jingwei’s agreement with Japan.|汪精衛の対日協定に反対。','共产党员自己要做抗战的模范。|Communists are to set an example in resisting Japan.|共産党員自ら抗戦の模範になる。','七月把要求直接写到每个党员身上。|The July appeal addresses every Party member directly.|七月は党員一人ひとりに呼びかける。'],
    ['团结|Unity|団結','反对各军内部的冲突，反对破坏抗日根据地。|Oppose clashes among allied forces and attacks on resistance bases.|味方同士の衝突と抗日根拠地の破壊に反対。','同一切尚能抗日的人团结，对自己的党员也有约束。|Seek unity with all still prepared to resist. This also constrains Party members.|なお抗日できる人と団結する。自党の党員も制約を受ける。','读下一段，一党在政权里应占多少名额，也成了团结的问题。|The next paragraph makes even the allocation of government posts a matter of unity.|次の段では、政権で一党が占める割合も団結の問題になる。'],
    ['进步|Progress|進歩','被拘的青年、说话和出报的自由，都在这一栏。|Detained young people and freedom of speech and publication enter here.|拘束された青年、発言と出版の自由が挙がる。','七月这段把目标写到建立独立、自由、民主的共和国。|In the July passage the goal is an independent, free, democratic republic.|七月のこの段は、独立した自由で民主的な共和国を目標に掲げる。','题签是为便于对读加的。七月没有把二月各件事照原次序重说一遍。|These are editorial tabs. The July text does not repeat February’s list in order.|見出しは比較のために加えた。七月は二月の項目を順に繰り返してはいない。']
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
    ['写成文章|Publish an article|記事にする',6,'设报馆刊出，夜校订有这张报。|Assume publication and a subscription at the school.|新聞に載り夜学が購読していたと仮定する。','读报组来问，实行宪政于我们有什么好处。这才用得着原文所说的另一件事，研究。|Suppose the readers ask what constitutional government would do for them. Now the other duty in the speech, study, becomes pressing.|読書会から憲政が自分たちに何の役に立つかと聞かれた。ここで講演が挙げたもう一つの役目、研究が要る。']
   ]}},
 'v2-34':{title:'“中间”的三个位置|Three positions in the middle|「中間」にいる三者',
  prompt:'三月的抗日统一战线策略报告，把三种人都列在中间。请他们坐在一桌。先谈眼前的一桩利害，再谈要同哪一方合作。下列各席依据文中的分类设想，个人怎样作主还不知道。|A March report places three groups in the middle. Seat their representatives at one table. Examine what is at stake before discussing cooperation. These seats illustrate Mao’s categories. No individual’s decision is known.|三月の統一戦線に関する報告は三者を中間に置いた。一卓に着いてもらい、利害を見てから協力について考える。席は本文の分類に基づく仮例で、個人の決断はわからない。',
  model:true,
  board:{kind:'contact',
   face:'meeting',
   heading:'三张座签|Three place cards|三枚の席札',
   names:['本地厂主|Local mill owner|地元の工場主','开明绅士|Reform-minded gentry|開明紳士','地方实力派|Regional commander|地方軍の有力者'],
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
     ['可能中立|Neutrality possible|中立の可能性','同国民党中央有矛盾，同进步势力也有矛盾。作者在这里说的结果，可能仅是中立。再看下段的三个条件。|There are tensions with the Kuomintang centre and with progressive forces. Mao sees neutrality as one possibility. Check the three conditions in the next paragraph.|国民党中央とも進歩勢力とも対立する。著者が見る可能性の一つは中立にとどまることだ。次の段の三条件も読む。']
    ]
   ]}},
 'v2-35':{title:'同一份指示的两个去处|Two destinations for one directive|一通の指示、二つの宛先',
  prompt:'两张抄件，一张写放手发展，一张写谨慎从事。你替收文人查清，哪一张讲战区，哪一张讲国民党统治区。指示原送东南局。图上举几处适用的地方，还须查第六条末句的例外。|One copy calls for expansion and the other for caution. Check which concerns a war zone and which a Kuomintang-administered area. The directive went to the Southeast Bureau. Restore the places and check the qualification at the end of point six.|一枚は思い切って広げよ、もう一枚は慎重にせよとある。戦区と国民党支配区のどちらに当たるか確かめ、宛先は東南局。適用の例を見て第六項末尾の但し書きも調べよう。',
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
      '抄件省下了开头几个字。送错地方，会把战争区域内的主张当作各地通例。|The opening words are missing. A misdirected copy might turn a policy for war zones into a rule for every place.|冒頭の数文字が抜けている。宛先を誤ると戦区の方針をどこにでも当てはめてしまう。'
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
  prompt:'一月二十日。部队里要知道由谁接办，报馆里要知道叶挺的处境。先把命令和谈话分别送出，再把两页并起来，按人名找。|20 January. The troops need to know who takes charge. Newspapers want news of Ye Ting. Open the order and the interview separately, then follow each name across both.|一月二十日、部隊では誰が引き継ぐか、新聞社では葉挺がどうなったかが知りたい。命令と談話を別々に開いてから、人名ごとに二枚を照合する。',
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
