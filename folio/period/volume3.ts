import type {Book} from './format'
export const volume3:Book={
 'v3-02':{title:'填一张本县调查表|A county return with blanks|空欄のある県の調査票',
  prompt:'你到县里接事，行李中有一部希腊史。眼前要报本县出什么、收成归谁、年年是否一样。试从书箱、收租簿和访谈中找凭据，能填几格便填几格。|You arrive at a county post with a history of Greece in your luggage. The office needs local crops, who keeps the harvest and whether the division changes. Try the books, rent records and interviews.|県に着任した。荷物にはギリシャ史が一冊。まず小作農の一戸について、どんな作物を作り、年によって収穫や小作料がどう変わるかを調べる。本、帳簿、聞き取りのどれで調査票の各欄を埋められるだろう。',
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
 'v3-04':{title:'六月二十二日的消息|News of 22 June|六月二十二日の知らせ',
  prompt:'上月文件还在警惕美国同日本妥协。六月二十二日德军进攻苏联，隔日有了新指示。按日期摊开，查“联合”的对象究竟写到哪些人。|Last month’s paper warned of a US deal with Japan. Germany attacks the Soviet Union on 22 June. A new directive follows the next day. Check the dates and exactly whom the directive seeks to unite.|先月の文書はアメリカと日本の妥協を警戒した。六月二十二日に独ソ戦が始まり、翌日に新たな指示が出た。順に開いて、誰と手を結ぶと書くか確かめる。',
  compare:['v3-03',0,'五月的顾虑|Concerns in May|五月の懸念','日美妥协'],
  board:{kind:'dateline',
   chronicle:true,heading:'事变与文件的日期|Events and documents|事件と文書の日付',
   dates:[
    ['5 · 25|25 May|5月25日','美国会不会牺牲中国的利益，去同日本妥协？|Might the United States reach terms with Japan at China’s expense?|米国は中国の利益を犠牲にして日本と妥協するだろうか。'],
    ['6 · 22|22 Jun|6月22日','欧洲战局有变。|A change in Europe.|欧州で戦局が変わる。'],
    ['6 · 23|23 Jun|6月23日','中共中央作指示。|A CPC directive.|中国共産党中央の指示。']
   ],
   cables:[
    [0,'美日|US and Japan|米日','前一篇反对牺牲中国利益的日美妥协。|The preceding text warns against a settlement at China’s expense.|前篇は中国の利益を犠牲にする日米妥協に反対した。','五月的指示在提防这种危险。单凭这份文件，不能说两国已经成交。|The May directive warned of a possible deal. It gives no evidence that one had been struck.|五月の指示はその危険を警戒していた。この文書で米国と日本の妥協が成立したとはいえない。'],
    [1,'德苏|Germany and USSR|独ソ','德军进攻苏联。|Germany invades the Soviet Union.|ドイツ軍がソ連に侵攻した。','这是第二天指示开头所据的消息。这一栏只记事件发生日。|This is the event cited at the start of the next day’s directive. The date is the date of invasion.|翌日の指示が冒頭に据えた知らせ。ここでは侵攻の日を記す。'],
    [2,'英国、美国|Britain and US|英米','第三项主张联合英美及其他各国反对德意日法西斯统治者的人。|Point three seeks allies in Britain, the United States and elsewhere who oppose the fascist rulers of Germany, Italy and Japan.|第三項は英米などで独伊日のファシスト支配者に反対する人々との連携を求めた。','五月反对一项交涉可能的后果，六月按对法西斯的态度找同盟者。美国二字前后出现，所指的行动变了。|May concerns the possible outcome of talks. June seeks allies by their opposition to fascism. The US appears in both, in different connections.|五月は交渉の行方を警戒し、六月は反ファシズムの立場で仲間を求める。同じ米国でも論じる行動が違う。']
   ],
   future:'等到这一天再读，免得把新指示倒填到旧电报里。|Wait for this date before adding the new directive to the file.|この日を待って開き、後の指示を古い電報に書き込まずにすませよう。'}},
 'v3-06':{title:'开学时的两本笔记|Two notebooks on the first day of class|入学の日の二冊のノート',
  prompt:'设两名学员同桌，一人学过减租的法令，一人记得村里佃户交给地主多少谷子。把两本笔记放在一起，再换一户算。|Two students share a desk. One has studied the rule for reducing rent. The other knows how much grain one tenant paid the landlord. Compare their notes, then try a second family.|同じ机に着いた二人のうち、一人は小作料引き下げの規定を学び、一人は小作人が地主に納めた穀物の量を覚えている。ノートを合わせ、別の家にも当てはめる。',
  model:true,
  compare:['v2-37',17,'设例所据的减租办法|Rent policy used here|設例の根拠となる減租方針','二五减租'],
  board:{kind:'pairing',
   heading:'开学日 · 同桌|First day · desk mates|初日・同じ机',
   sides:['学校来的|From school|学校から','乡里来的|From a village|農村から'],
   lenses:[
    ['怎么算|Calculation|計算','照原租减二成五。笔记本上有比例，原租多少没写。|Cut a quarter off the old rent. The rate is there, the original amount is missing.|元の小作料を二割五分減らす。割合はあるが元の額がない。','一户过去交谷四十斗。只抄了旧账，没写怎么算。|One family paid forty dou of grain. An old entry, with no rule for reduction.|ある家はもともと穀物四十斗を納めた。額だけで計算法はない。','两本合起来，才算出少交十斗。这是借减租作的算例。|Together the notes yield a ten-dou reduction. The numbers are ours.|二冊を合わせれば、小作料が十斗減るとわかる。これは講演の考え方を小作料に当てはめた仮の例だ。'],
    ['能否推开|Apply elsewhere?|他にも通じるか','学过减租，还没看见本县的租约。|Knows the policy but has seen no local contracts.|方針は学んだが、この県の契約を見ていない。','这一家少交十斗，便想家家都少交十斗。|Supposes every household can deduct ten dou.|一戸が十斗なら全戸も十斗と考えた。','第二户若只交二十斗，同一比例就只减五斗。拿条文代替调查，拿一户代替各户，各有各的毛病。|A second rent of twenty would fall by five. A rule cannot supply the local figures, and one case cannot supply every other one.|別の家が二十斗なら五斗減る。条文だけでは地元の額がわからず、一戸の額で全戸も決まらない。']
   ]}},
 'v3-07':{title:'城墙上的两个字|Two characters on the city wall|城壁に書かれた二文字',
  prompt:'从延安城门口经过，墙上标语起头两个字有些古怪。先走近，把认不出的那一笔圈上。照平常的写法改过，退到街上再读。|Passing the city gate in Yan’an, you stumble over the first word on a wall. Step closer, circle the difficult strokes, repaint them in the ordinary form and step back.|延安の城門を通る。壁の標語の初めの二字が読みにくい。近づいて引っかかる所に丸をつけ、ふつうの字に直して通りから読む。',
  board:{kind:'wall'}},
 'v3-09':{title:'一张越缩越小的供给图|When the supply area shrinks|補給を担う地域が縮む',
  prompt:'你管根据地的供给。原有六处交粮，机关照原额领用。把还能送来粮食的地方一处处减掉。再缩减机关的领粮额，看看缺口。|You keep the grain accounts of a wartime base. Six villages supply its offices. Reduce the number still able to deliver, then lower the offices’ draw and check the shortfall.|あなたは根拠地の食糧係だ。六つの村から穀物を集め、軍や役所に回している。穀物を届けられる村が減ったら、軍や役所が使う量を変えて、足りるかどうか確かめる。',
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
  prompt:'全西北的主力写着三个集团军，黄河边又列出三个军。先看清这两种编制，再切到河防三个军，对照原来和近日的部署，读毛泽东据此提出的质问。|Mao lists three army groups in the Northwest and three corps along the Yellow River. These are different levels of command. Select the river defence corps and compare their earlier and recent positions. What change prompted Mao’s public challenge?|西北の主力は三個集団軍、黄河の守りに就いたのは三個軍。毛が国民党に公に問いただした文章で、部隊の単位を見比べよう。「河防の三個軍」で従来と最近の配置を比べてから、毛の主張を読む。',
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
  prompt:'蒋介石在会上重提中共作过的承诺。把一九三七年的宣言拆成四条，一条一条去核毛泽东的答复。到第四条，尤其留心那支军队的番号。|Chiang invokes earlier public pledges by the CCP. Take the 1937 declaration clause by clause and compare Mao’s answers. At the fourth, watch what happened to the name of one army.|蒋介石が持ち出した一九三七年の宣言を、一項ずつ毛の答えと照合する。第四項でいう国民政府の指揮下から、新四軍が外れたのはなぜか。',
  more:[
   [12,'一九三七年宣言|The declaration|一九三七年の宣言','九月二十二日发表共赴国难宣言']
  ],
  board:{kind:'files',
   heading:'共赴国难宣言|The 1937 declaration|国難に共に当たる宣言',
   columns:['一九三七 · 中共承诺|1937 · CCP pledge|一九三七年・中共の約束','一九四三 · 看毛的答复|1943 · Mao’s reply|一九四三年・毛の答え'],
   objection:'一九四三 · 据本文引蒋介石的发言，他要求中共放弃武装割据，停止袭击国军破坏抗战，实践四条诺言。|1943 · As quoted here, Chiang demands that the CCP give up armed separatism, stop what he calls attacks on government troops that sabotage resistance, and keep all four pledges.|一九四三年。毛が引いた発言によると、蒋介石は、共産党が武力で各地を支配し、国民党軍を襲って抗戦を妨げていると非難した。そうした行動をやめ、四つの約束を守れと要求した。',
   papers:[
    ['三民主义|Three People’s Principles|三民主義','为实行孙中山的三民主义奋斗。|Work to realize Sun Yat-sen’s Three People’s Principles.|孫文の三民主義の実現に努める。','毛举边区和敌后各根据地的政策，说没有一条相违。|Mao cites policies in the border region and bases behind Japanese lines and says none contravenes the principles.|毛は、辺区と各抗日根拠地での中共の政策はどれも孫文の三民主義に反しないと言う。'],
    ['土地与政权|Land and government|土地と政権','停止以暴动推翻国民党政权、以暴力没收地主土地的政策。|End the policies of insurrection against the Kuomintang government and forcible confiscation of landlords’ land.|暴動で国民党政権を倒し、暴力で地主の土地を没収する政策をやめる。','毛说已经遵守，继续遵守又以国民党不投降、不破裂合作、不发动反共内战为条件。|Mao says the pledge has been kept. He makes future compliance conditional on no surrender, break in cooperation or anti-Communist civil war by the Kuomintang.|守ってきたと毛は言う。今後の履行には国民党が降伏せず、合作を破らず、反共内戦を起こさないという条件を置く。'],
    ['边区|Border region|辺区','把红色政府改为特区民主政府，求得政权统一。|Reorganize the Red government into a democratic special region to unify the country’s administration.|赤色政権を特区の民主政府に改組し、政権の統一を図る。','毛说改组早办了，要求国民政府依法承认边区和敌后根据地。|Mao says reorganization is complete. He asks the National Government for legal recognition of the region and the bases.|改組は済んだとして、国民政府に辺区と根拠地の法的承認を求める。'],
    ['军队统辖|Army command|軍の統轄','改红军番号，编入国民革命军，受国民政府军事委员会统辖，开往前线。|Redesignate the Red Army, incorporate it into the National Revolutionary Army and serve at the front under the Military Council of the National Government.|紅軍の名称と番号を改め、国民革命軍に編入し、国民政府軍事委員会の統轄で前線に出る。','毛承认新四军此时由中共中央直接统辖。他追溯到一九四一年一月十七日的解散令，要求撤令、恢复番号，才好恢复统辖。|Mao acknowledges that the CCP Central Committee now commands the New Fourth Army directly. He cites the dissolution order of 17 January 1941 and seeks its repeal and reinstatement of the unit before command can revert.|毛は新四軍が中共中央の直轄にあると認める。一九四一年一月十七日の解散令を挙げ、統轄を戻すために命令の撤回と番号の復活を求める。']
   ],
   finding:'蒋的总责问只引一次。逐条的分说出自毛的文章，双方并未在这里合签一张履约清单。|Chiang’s general charge is quoted once. The clause-by-clause answers come from Mao. The parties have signed no joint reckoning here.|蒋の発言は総括的な問いかけだ。逐条の説明は毛の文章による。双方が履行を認めて署名した一覧表はここにはない。'}},
 'v3-18':{title:'争议过后的下一次分工|Who works together tomorrow?|明日の仕事を誰とするか',
  prompt:'延安讨论四中全会到遵义会议间的事情。假定明天还要一道下乡查田。你执笔写纪要，也须开出同行人的名单。两张纸分开改。|In Yan’an, Party leaders are reviewing decisions taken between 1931 and 1934. Suppose a team is to investigate land distribution tomorrow. Write the minutes of the review and choose the team separately.|十年ほど前の党内会議で争われた土地分配の方針を、いま延安で検討している。あす村へ調査に行くとしたら、議事録にどこまで書くか、かつての同僚に同行を頼むか、別々に決めてみよう。',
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
     ['事已写明|The issue is clear|争点は明らか','在没收地主土地分给少地、无地农民这一点上原有一致。纪要指明地主不分田、富农分坏田的分歧，名单却取消了共事的机会。|There was agreement on distributing landlords’ land to those with little or none. The disputed exclusions and poor plots are on record, but there will be no joint inquiry.|地主の土地を土地の少ない農民と持たない農民に分ける点は一致。地主には分けず、豊かな農家にはやせた土地を分けるのか。争点を記録できても、当時の仲間と一緒には調べられない。'],
     ['两张纸，各记各的|Two distinct records|別々の記録','纪要批评地主不分田、富农分坏田，名单仍有当年主张这办法的人。再读原文里“弄清楚”和“宽大”各指的是什么。|The minutes fault withholding land from landlords and giving poor plots to rich peasants. The colleague who argued for it remains. See what Mao wants clarified and whom he would treat leniently.|地主に分けず、富農に悪い土地を与えた点を批判しながら、当時の提案者も同行する。何を明らかにし、誰に寛大であれとしたかを本文で読む。']
    ]
   ]}},
 'v3-21':{title:'一百五十万人和一所夜校|A million and a half people, one night school|百五十万人と一校の夜学',
  prompt:'边区的数目一算，学堂应当多开。轮到本村，借得一处屋子，一天只好教一班。你挨家去问，排一排课，看看哪一家仍要落下。|The regional figures call for schools. Your village can borrow one room for one class a day. Ask the households, set a timetable and see who still has to stay away.|辺区の数字からすれば学校がいくつも要る。この村では部屋が一つ借りられ、一日に一組だけ教えられる。各戸を訪ねて予定を立て、誰が通えないかを確かめる。',
  model:true,
  board:{kind:'attendance'}},
 'v3-22':{title:'库房能撑几个年头|How long will the stores last?|倉の蓄えは何年もつか',
  prompt:'新开辟的地方，头一回发东西，四样都齐。假定以后买不进来，你替库房逐项找来路。织布的另存了一季原棉，试着只开织坊，接连翻两年账。|A new district has enough supplies for now. Suppose it can no longer buy goods from outside. The weavers have one season’s raw cotton left. Set up spinning and weaving alone and see what the district can supply in two years.|新しく開いた地区で最初の配給には四品そろった。外から買えないと仮定して地元の調達先を探す。織物工房の手持ちの綿はあと一期分。工房だけを開いて二年分の帳面をめくる。',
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
 'v3-23':{title:'晋察冀寄来的剪报|A clipping from Shanxi-Chahar-Hebei|晋察冀から来た切り抜き',
  prompt:'先替编辑部拟一句短评。游击队一天要搬几次家，顾得上生产么？再把一月二十八日的报道剪几条贴进稿里，看看短评要不要改。|Draft a first line for the paper. Can a guerrilla unit that moves several times a day produce its own supplies? Paste in evidence from the 28 January report, then reconsider your line.|遊撃隊は一日に何度も移動する。そんな部隊に生産ができるのか。まず短評の案を選び、一月二十八日の記事から切り抜きを添えて、どこまで裏付けられるかを確かめよう。',
  more:[
   [2,'荒地和伙耕|Plots and partners|荒れ地と共同耕作','小块荒地'],
   [3,'三个作坊|Three workshops|三つの工房','一个毡帽坊']
  ],
  board:{kind:'letter',
   clipping:true,heading:'张平凯的报道 · 记上年事|Zhang Pingkai on the previous year|張平凱が一月に報じた前年の活動',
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
 'v3-26':{title:'散会后讲给谁听|Taking a story out of the hall|会場を出て誰に語るか',
  prompt:'七大闭幕，三件大事办完了。毛泽东临散会又讲起愚公，听到谁来搬山这一层，话就讲到了会场外面。|The congress had finished three tasks. As it closed, Mao told a story about an old man digging away mountains. Follow the story to the people who would have to help outside the hall.|党大会で三つの仕事が済んだ。閉会にあたって毛が語った愚公の話は、誰が山を動かすかというところで会場の外へと広がる。',
  board:{kind:'parable'}},
 'v3-31':{title:'八月九日至十三日的四份文件|Four documents from 9 to 13 August|八月九日から十三日までの四つの文書',
  prompt:'把日历夹在两卷中间。从八月九日逐日翻过，查一查延安的文章和当日的外交文件。这里按文件日期排，没有假定延安当日就收到了外电。|Slip a calendar between the volumes. Turn from 9 August to the 13th. The Yan’an texts and diplomatic papers appear by document date. We do not know when news reached Yan’an.|第三巻の末尾から第四巻の冒頭へ。八月九日から十三日まで日を追い、延安の文章と外交文書を比べよう。外国で出た文書がその日のうちに延安へ届いたとは限らない。',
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
