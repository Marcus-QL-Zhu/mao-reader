import {type Frame,type Power,type Tone,type Era,towns,byDate as old} from '../src/epochs'
import {L} from '../src/edition'
import type {Point} from './catalog'

// County-level coordinates locate an episode. They do not claim surveyed control lines.
const add=(k:string,x:number,y:number,name:string)=>{towns[k]={at:[x,y],name:L(name)}}
add('xingguo',115.36,26.34,'兴国|Xingguo|興国')
add('shanghang',116.42,25.05,'上杭|Shanghang|上杭')
add('tingzhou',116.35,25.84,'汀州|Tingzhou|汀州')
add('lintong',109.21,34.37,'临潼|Lintong|臨潼')
add('tangxian',114.98,38.75,'唐县|Tang County|唐県')
add('jingxian',118.41,30.69,'泾县|Jing County|涇県')
add('yancheng',120.14,33.38,'盐城|Yancheng|塩城')
add('jinzhou',121.13,41.1,'锦州|Jinzhou|錦州')
add('siping',124.35,43.17,'四平|Siping|四平')
add('harbin',126.63,45.76,'哈尔滨|Harbin|ハルビン')
add('qiqi',123.96,47.34,'齐齐哈尔|Qiqihar|チチハル')
add('zhangjiakou',114.89,40.81,'张家口|Zhangjiakou|張家口')
export const addedReferences={
 harbin:['https://www.hebzx.gov.cn/system/2024/09/23/030306812.shtml',L('河北省政协文史 · 哈尔滨|Hebei CPPCC · Harbin|河北省政協・ハルビン')],
 northEast:['https://sz.ouhai.gov.cn/art/2021/8/19/art_1229789209_58828870.html',L('瓯海史志 · 七七决议|Ouhai archives · July resolution|甌海史誌・七七決議')],
 caixi:['https://yndzj.gov.cn/yndzj/zts/ztcs/_302606/761386/index.html',L('才溪乡调查回顾|The Caixi investigation|才渓郷の調査')],
 changgang:['https://www.xingguo.gov.cn/xgzf/c114397/202207/50224e8cc52f4372afd41d2562992bce.shtml',L('兴国县 · 长冈乡调查|Xingguo County · Changgang|興国県・長岡郷の調査')],
 xian:['https://www.cac.gov.cn/2026-06/11/c_1783352521338351.htm',L('新华社 · 西安事变记|Xinhua · The Xi’an Incident|新華社・西安事件')],
 xianArchives:['https://daj.shaanxi.gov.cn/Article/View?id=1392',L('陕西省档案馆 · 东北军与西安事变|Shaanxi archives · Northeastern Army|陝西省档案館・東北軍')],
 ambulance:['https://www.xiongan.gov.cn/20250808/8eaca2180be242c1ac36d1836f0ae1f3/c.html',L('中国雄安 · 白求恩医疗队|Xiongan · Bethune’s medical team|雄安・ベチューンの医療隊')],
 transfer:['https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11734455.html',L('盐田区档案 · 政府西迁|Yantian Archives · Relocation west|塩田区档案・政府の西遷')],
 hold:['https://www.mod.gov.cn/gfbw/qwfb/4888306.html?big=fan',L('党史大事记 · 一九三八年十月|CPC chronology · October 1938|党史年表・一九三八年十月')],
 reform:['https://www.shac.net.cn/mgdacs/mgsqjgsz/201505/t20150514_2926.html',L('中国第二历史档案馆 · 日伪政权|Second Historical Archives · Occupation regimes|中国第二歴史档案館・占領下の政権')],
 fourth:['https://dsfz.xuancheng.gov.cn/News/show/1669026.html',L('宣城市地方志 · 新四军军部|Xuancheng · New Fourth Army headquarters|宣城市地方志・新四軍軍部')],
 jing:['https://www.ahjx.gov.cn/Content/show/33518.html',L('泾县地方志 · 云岭与茂林|Jing County · Yunling and Maolin|涇県・雲嶺と茂林')],
 saltcity:['https://szw.yancheng.gov.cn/art/2015/5/18/art_530_551563.html',L('盐城市史志 · 重建军部|Yancheng · Reconstituting headquarters|塩城市史・軍部の再建')],
 truce:['https://history.state.gov/historicaldocuments/frus1946v09/d25',L('美国外交文书 · 停战执行部|FRUS · Executive Headquarters|米国外交文書・軍事調停執行部')],
 consult:['https://www.gdtzb.gov.cn/txzt/qzzggcdcl100zn/dsxxjj/content/post_84026.html',L('统战史料 · 一九四六年的政协|United Front history · 1946 political talks|統一戦線史・一九四六年の政治協商会議')],
 exit:['https://www.nppa.gov.cn/xxfb/tt/202106/t20210628_665643.html',L('百年大事记 · 一九四七年三月|CPC chronology · March 1947|党史年表・一九四七年三月')],
 ration:['https://historymuseum.nju.edu.cn/info/1171/12271.htm',L('南京大学档案馆 · 五二〇运动与伙食费|Nanjing University Archives · The food allowance|南京大学档案館・五二〇運動と食費')],
 students:['https://ddh4.cau.edu.cn/dszl/3edf34baebea48da80b9a2c001cd6916.htm',L('中国农业大学档案馆 · 北平学生运动|China Agricultural University · Beiping student movement|中国農業大学・北平の学生運動')]
} as const
type Source=keyof typeof addedReferences
export const extraByGroup:Record<string,Source[]>={}
function pin(id:string,tone:Tone,nodes:string,name:string,head:string,caption:string,refs:Source[],related?:Point):Power{
 extraByGroup[id]=refs
 return {id,tone,places:nodes.split(' '),name:L(name),title:L(head),fact:L(caption),stake:L(head),links:[],related}
}
const chart=(id:string,when:string,tab:string,area:Frame,groups:Power[],start?:string):Era=>({
 id,when,tab:L(tab),title:L(tab),summary:L(tab),area,groups,lines:[],start
})
const earlier=(id:string)=>old('may42').groups.find(g=>g.id===id)!
const villages=chart('nov33','1933.11–1934.01','闽赣调查|Village inquiries|福建と江西の調査',[114.8,24.58,117.08,26.9],[
 pin('office33','cpc','ruijin','苏维埃中央政府|Soviet centre|中央政府','江西瑞金 · 两册调查|Ruijin · Two surveys|江西瑞金・二つの調査',
  '从瑞金到乡下，办调查的人带回来两本小册子。第二年一月开会，毛泽东要代表们拿长冈、才溪两乡和别处的工作相比较。|The investigations produced two pamphlets. In January Mao asked delegates to compare work in Changgang and Caixi with practice elsewhere.|二つの村の調査が小冊子になった。翌年一月の会議で毛沢東は長岡、才渓の仕事を他の土地と比べるよう求めた。',['changgang','caixi'],['v1-11',5]),
 pin('county33','soviet','xingguo','长冈乡政府|Changgang|長岡郷','江西兴国 · 失火以后|Xingguo · After a house fire|興国・火事の後',
  '长冈乡有人家失了火，乡政府出面帮着筹钱修屋。报告把这些小事和当地征集公债、动员参军的数字写在了一起。点标兴国县。|In Changgang the local government helped raise money for a family after a fire. Mao put this beside the figures for bonds and recruitment. The point marks the county.|長岡郷で火事が起き、郷政府が家の再建のために募金を手伝った。公債や入隊の数字と並べて語られた話である。印は興国県。',['changgang'],['v1-11',5]),
 pin('survey33','soviet','shanghang','才溪乡|Caixi|才渓郷','福建上杭 · 才溪的调查会|Shanghang · Caixi meetings|上杭・才渓の調査会',
  '上、下才溪都在上杭县。开调查会，从红军家属的优待，一直谈到乡间的物价和学校。图上标到县为止。|Upper and Lower Caixi were in Shanghang County. Meetings covered soldiers’ families, local prices and schools. The point locates the county.|上才渓と下才渓は上杭県にあった。調査会では紅軍兵士の家族への援助や、物価、教育を話し合った。印は県の位置。',['caixi'],['v1-11',5]),
 pin('city33','soviet','tingzhou','汀州市政府|Tingzhou|汀州市政府','福建汀州 · 烧柴和米|Tingzhou · Everyday supplies|汀州・日用品',
  '毛泽东举汀州市政府作反例。运输和征兵有人过问，市民过日子的事却搁下了。可与长冈乡的办法参看。|Mao cited Tingzhou as a contrary case. Officials attended to transport and recruits while everyday needs went unattended. Compare Changgang.|毛沢東が対照例に挙げた汀州市政府では輸送、徴兵に力を入れ、日々の暮らしを後回しにした。長岡郷と比べられる。',[],['v1-11',4])
])
const xian=chart('dec36','1936.12','西安事变|Xi’an Incident|西安事件',[106.7,31.4,120.9,37.66],[
 pin('armyX','zhang','lintong','张学良 · 东北军|Northeastern Army|張学良・東北軍','十二月十二日 · 临潼|12 December · Lintong|十二月十二日・臨潼',
  '张学良的东北军一部在临潼华清池扣留蒋介石。张学良、杨虎城要求停止内战，一致抗日。|Part of Zhang Xueliang’s Northeastern Army detained Chiang Kai-shek at Huaqing Pool in Lintong. Zhang and Yang Hucheng called for an end to civil war and joint resistance to Japan.|張学良の東北軍の一部が臨潼の華清池で蔣介石を拘束した。張学良と楊虎城は内戦停止と共同抗日を求めた。',['xian','xianArchives'],['v1-14',8]),
 pin('armyY','feng','xian','杨虎城 · 十七路军|17th Route Army|楊虎城・十七路軍','西安城 · 两支军队|Xi’an · Two regional commands|西安・二つの軍',
  '城内由杨虎城的十七路军控制。从南京来的数十名军政人员也被扣留。城内的这支军队同临潼的东北军各有统属。|Yang Hucheng’s 17th Route Army took control of the city and detained officials from Nanjing. It had a separate command from the troops at Lintong.|市内は楊虎城の第十七路軍が押さえ、南京から来た軍人や政府関係者を拘束した。臨潼の東北軍とは別の指揮系統である。',['xian'],['v1-14',0]),
 pin('contact36','cpc','yanan','中共代表|CCP contacts|中共代表','延安 · 四月的会谈|Yan’an · An April meeting|延安・四月の会談',
  '这一个点标的是先前见面的地方。四月，周恩来和张学良在延安密谈。到十二月十七日，周恩来等到西安参加谈判。|This point marks an earlier meeting. In April Zhou Enlai and Zhang Xueliang met privately here. On 17 December Zhou and others arrived in Xi’an for talks.|ここは以前の会談場所。四月に周恩来と張学良が延安で密会し、十二月十七日には周恩来らが交渉のため西安に入った。',['xian','xianArchives'],['v1-14',8]),
 pin('return36','nanjing','nanjing','国民政府|National Government|国民政府','南京 · 事变以后的声明|Nanjing · A statement challenged|南京・事件後の声明',
  '蒋介石获释回南京。十二月二十八日毛泽东评论蒋的声明，追问已经答应的条件如何兑现。|Chiang returned to Nanjing after his release. On 28 December Mao challenged his statement and pressed for the commitments to be honoured.|釈放された蔣介石は南京へ戻った。十二月二十八日、毛沢東は蔣の声明を取り上げ、約束の履行を迫った。',['xian'],['v1-14',0])
])

const lower:Frame=[103,25.6,124.7,42.25]
function occupation(year:39|40|41){
 const reorganised=year!==39,changed=year===41
 const city=pin('rear39','republic','chongqing','国民政府|National Govt|国民政府','重庆 · 国民政府|Chongqing · National Government|重慶・国民政府',
  '国民政府一九三七年十一月宣布移驻重庆。武汉失守后，长江上游的重庆和下游的南京已由不同的政府发号施令。|The National Government announced its move to Chongqing in November 1937. After Wuhan fell, the authorities upriver in Chongqing and downriver in Nanjing answered to different governments.|国民政府は一九三七年十一月に重慶への移転を宣言した。武漢陥落後、長江上流の重慶と下流の南京では別々の政府が命令を出した。',['transfer','hold','reform'])
 const army=pin('front39','occupied','wuhan','日军占领|Japanese occupation|日本軍占領','武汉 · 一九三八年十月失守|Wuhan · Taken in October 1938|武漢・一九三八年十月陥落',
  '徐州失守五个月后，日军又占了武汉。长江上中下游的局势又有变化。城里的占领军和周围乡村的抗日力量，须分别来看。|The fall of Xuzhou was already in the past. Japan’s occupation of Wuhan changed the situation along the Yangtze. Control of cities and resistance in the surrounding countryside could coexist.|徐州陥落からすでに時がたち、武漢を日本軍が占領して長江沿いの情勢が変化した。都市の占領と周辺農村の抗日活動は併存した。',['hold'])
 const base=pin('assembly','cpc','yanan','中共中央|CCP|中共中央','延安 · 边区和地方政权|Yan’an · Local government|延安・辺区の政権',
  '中共中央驻在延安。抗战中建立的各处根据地，政权里给党内、党外各留多少席位，后来有了三三制的规定。|The CCP centre was in Yan’an. Wartime bases faced a question of representation. The three-thirds policy set out a distribution of seats inside and outside the Party.|中国共産党中央は延安にあった。抗戦中の根拠地では党内外にどう席を配るかが問題となり、三三制が示された。',[],['v2-33',3])
 base.fields=earlier('base').fields
 const nanking=reorganised?
  pin('wang40','clients','nanjing','汪政权|Wang regime|汪政権','南京 · 汪精卫政权|Nanjing · Wang Jingwei’s government|南京・汪兆銘政権',
   '一九四〇年三月三十日，汪精卫在日军占领下的南京另立国民政府。地图用蓝色标出日方扶植的政权。往西沿江上溯，重庆也有国民政府。|On 30 March 1940 Wang Jingwei set up a rival National Government in Japanese-occupied Nanjing. Blue marks an administration sponsored by Japan. Follow the river west to the National Government in Chongqing.|一九四〇年三月三十日、日本軍占領下の南京に汪兆銘の国民政府が成立。日本が後押しした政権を青で示した。長江を西にさかのぼると重慶にも国民政府がある。',['reform','transfer']):
  pin('reform39','clients','nanjing','维新政府|Reformed Govt|維新政府','南京 · 维新政府|Nanjing · Reformed Government|南京・維新政府',
   '日军一九三八年在占领区扶植了维新政府。南京此时还没有汪精卫的政权。翻到下一期，同一个城头上挂的招牌又换过了。|Japan sponsored the Reformed Government here in 1938. Wang Jingwei’s regime had yet to be established. Compare the next date to see the change in the same city.|一九三八年に日本が占領地に維新政府をつくった。この時点ではまだ汪兆銘政権は成立していない。次の図で同じ南京の変化を比べられる。',['reform'])
 const autumn=pin('south40','fifth','jingxian','泾县 · 新四军军部|Jing County · New Fourth Army|涇県・新四軍軍部','泾县 · 云岭|Jing County · Yunling|涇県・雲嶺',
  '新四军军部设在皖南泾县云岭。番号列在国民革命军中，军队由共产党领导。下期把长江南北两处合看。|New Fourth Army headquarters was at Yunling, south of the Yangtze. It was a Communist-led force within the National Revolutionary Army. Compare the later locations on both sides of the river.|新四軍軍部は長江南岸の涇県雲嶺にあった。国民革命軍の編制に入り、中国共産党が指導した。次の図では川の両岸を見比べられる。',['jing','fourth'],['v2-38',1])
 const medical=pin('surgeon39','olive','tangxian','白求恩医疗队|Medical team|医療隊','河北唐县 · 白求恩|Tang County · Norman Bethune|河北省唐県・ベチューン',
  '白求恩一九三八年到延安，又赴晋察冀。次年十一月十二日在唐县逝世。十二月写成的纪念文章，开头几句话走的便是这段路。标记为县，未标医院。|Bethune arrived in Yan’an in 1938 and went to the Shanxi–Chahar–Hebei region. He died in Tang County on 12 November 1939. These are the places behind the December memorial. The marker locates the county.|ベチューンは一九三八年に延安へ来て晋察冀に移り、翌年十一月十二日に唐県で亡くなった。十二月の追悼文の冒頭にある足取りだ。印は県の位置。',['ambulance'],['v2-25',5])
 const incident=pin('pass41','republic','jingxian','泾县 · 国民党军|Jing County · KMT|涇県・国民党軍','皖南事变 · 泾县茂林|Southern Anhui · Maolin|皖南事件・涇県茂林',
  '一月初，新四军军部和所属部队北移，在泾县茂林一带遭国民党军包围攻击，叶挺被扣。图上用泾县位置示意事发地区，往北的盐城另有一段下文。|In early January, Nationalist troops surrounded and attacked the New Fourth Army headquarters column near Maolin as it moved north. Ye Ting was detained. The marker locates Jing County. The story continues in Yancheng.|一月初め、北へ移動する新四軍軍部と部隊を国民党軍が涇県茂林付近で包囲攻撃し、葉挺が拘束された。印は涇県。北の塩城に後日談がある。',['jing','saltcity'],['v2-38',1])
 const reassembly=pin('renew41','fifth','yancheng','盐城 · 新四军|Yancheng · New Fourth Army|塩城・新四軍','盐城 · 重建军部|Yancheng · A new headquarters|塩城・軍部の再建',
  '文章写在一月二十日，命令里陈毅任代理军长。五天以后，重建军部大会在江苏盐城举行。两点说明军部的变动，不能当作原部队的行军路线。|The order of 20 January named Chen Yi acting commander. Five days later a meeting marked the reconstitution of headquarters in Yancheng. The two points describe an institutional change. They do not trace a march.|一月二十日の命令で陳毅は軍長代理に任命され、五日後に江蘇省塩城で軍部再建の大会が開かれた。二つの点は組織の変化を示し、部隊の行軍経路は示していない。',['saltcity'],['v2-38',1])
 return chart(year===39?'nov39':changed?'jan41':'mar40',year===39?'1939.11':changed?'1941.01.07–25':'1940.03.30',
  year===39?'抗战的前后方|Occupation and resistance|占領と抗戦':changed?'皖南事变|Southern Anhui|皖南事件':'两个国民政府|Rival governments|二つの国民政府',
  lower,[base,city,army,nanking,{...earlier('rural'),related:['v2-33',2]},...(changed?[incident,reassembly]:[autumn]),...(year===39?[medical]:[])],year===39?'front39':changed?'pass41':'wang40')
}

const civil:Frame=[103.5,26.6,123.4,42.3]
const truce=chart('jan46','1946.01','停战与政协|Truce and talks|停戦と協商',civil,[
 pin('conference','republic','chongqing','政治协商会议|Consultation|政治協商会議','一月十日 · 重庆|10 January · Chongqing|一月十日・重慶',
 '国共两党公布停战协定的这一天，政治协商会议在重庆开幕。参加会议的，还有别的党派和无党派人士。会开到一月三十一日。|A political consultative conference opened in Chongqing the day the ceasefire agreement was announced. Other parties and independents joined the Nationalists and Communists. It ran until 31 January.|停戦協定が発表された日、重慶で政治協商会議が始まった。国共両党のほか、別の党派や無党派の人々も参加した。会期は一月三十一日まで。',['consult'],['v4-12',8]),
 pin('executive','slate','beiping','军调部|Truce office|軍事調停執行部','北平 · 三方代表|Beiping · Three commissioners|北平・三者の代表',
 '停战令公布，分驻各地的军队怎样收到一道双方都承认的命令？北平设执行部，国民政府、中共、美国各派一名代表。美国外交文书中存有三人一致同意才发令的条款。|How could both sides recognise the same order? The arrangement for Executive Headquarters in Beiping provided for a commissioner each from the government, the CCP and the United States. Orders required all three to agree.|双方が認める命令をどう各地へ届けるか。北平の軍事調停執行部には国民政府、共産党、米国の代表を一人ずつ置き、全員の同意で命令を出す取り決めだった。',['truce'],['v4-12',7]),
 pin('orders46','cpc','yanan','中共中央|CCP|中共中央','延安 · 另一道停战令|Yan’an · The other ceasefire order|延安・もう一つの停戦命令',
 '双方的命令约定同时生效。后来七月的中共文件重新提起这次停战，责备国民党破约。把年初的协议同半年的结果分开读。|Both ceasefire orders were to take effect together. In July a Communist directive accused the Nationalists of breaking the agreement. Read the original arrangement apart from the later accusation.|双方の停戦命令は同時に発効する取り決めだった。半年後の七月に共産党の指示は国民党の違約を責めた。年初の協定と後の批判を分けて読める。',['truce','consult'],['v4-12',0])
])
const spring=chart('may47','1947.03–05','延安与学潮|Yan’an and the student protests|延安と学生運動',civil,[
 pin('occupied47','republic','yanan','胡宗南部|Hu Zongnan|胡宗南軍','三月十九日 · 延安易手|19 March · Yan’an changes hands|三月十九日・延安の交替',
  '国民党军进了延安。中共中央和解放军总部撤出城，仍留在陕甘宁边区。文件里说守边区和退出延安城，是两件事。|Nationalist troops entered Yan’an. The Communist leadership and PLA headquarters withdrew from the city and stayed in the border region. The city and the region were different things.|国民党軍は延安に入った。共産党中央と解放軍本部は市内を離れ、引き続き陝甘寧辺区に残った。延安の市街と辺区は広さが違う。',['exit'],['v4-18',7]),
 pin('work47','cpc','xibaipo','中央工委|Work committee|中央工作委員会','河北西柏坡 · 另一路人|Xibaipo · A separate committee|西柏坡・別の委員会',
  '刘少奇、朱德等组成中央工作委员会，前往河北平山西柏坡。图上只标这个委员会的去处。中央其余机关另有所在。|A working committee including Liu Shaoqi and Zhu De went to Xibaipo in Pingshan County. This point marks that committee’s destination. Other central bodies were elsewhere.|劉少奇、朱徳らの中央工作委員会は河北省平山県の西柏坡に向かった。印はこの委員会の行き先で、ほかの中央機関は別の場所にあった。',[],['v4-18',14]),
 pin('food47','olive','nanjing','南京 · 学生伙食|Nanjing · Student meals|南京・学生の食費','南京 · 两根半油条|Nanjing · Two and a half fried dough sticks|南京・揚げパン二本半',
  '南京大学档案馆记下当年一笔账。公费生每月的副食费从上年十二月起是法币二万四千元，到五月，折到每日，只够买两根半油条。这里算的是副食费。|Nanjing University’s archive gives a measure of inflation. The monthly allowance for food other than staples stayed at 24,000 fabi yuan from December. By May a day’s share bought only two and a half fried dough sticks.|南京大学の資料によると、官費生の副食費は前年十二月から月二万四千法幣元のまま。五月には一日分で油条が二本半しか買えなかった。主食を除く副食費の話である。',['ration'],['v4-20',4]),
 pin('may20','lilac','tianjin beiping shanghai','学生运动|Student protests|学生運動','五月的街头 · 第二条战线|The streets in May · A second front|五月の街頭・第二の戦線',
  '上海、北平等地学生相继示威。五月二十日南京、天津有学生被打伤、被捕。五月三十日，毛泽东把学生运动称作第二条战线。点标运动发生的城市。|Students demonstrated in Shanghai, Beiping and other cities. Students were beaten and arrested in Nanjing and Tianjin on 20 May. Ten days later Mao called the movement a second front. The dots mark protest sites.|上海、北平などで学生がデモを行い、五月二十日には南京と天津で学生が負傷し、逮捕された。十日後、毛沢東はこの運動を第二の戦線と呼んだ。点は運動が起きた都市。',['students','ration'],['v4-20',2])
],'food47')
const autumn=chart('dec48','1948.12.17','三个战区|Three campaigns|三つの戦域',[111.7,31.8,127.85,45.31],[
 pin('northEast48','redArmy','shenyang jinzhou jilin','东北野战军|Northeast Field Army|東北野戦軍','十一月二日 · 沈阳|2 November · Shenyang|十一月二日・瀋陽',
  '沈阳易手，辽沈战役结束。锦州、长春、沈阳三处国民党军据点先后丧失。九月的电报写在这一切发生以前。|The fall of Shenyang ended the Liaoshen campaign. The Nationalists had lost their positions in Jinzhou, Changchun and Shenyang. The September telegram preceded all three events.|瀋陽の陥落で遼瀋戦役は終わった。国民党軍は錦州、長春、瀋陽の拠点を失った。九月の電報はその前に書かれた。',[],['v4-40',8]),
 pin('northFort','republic','beiping tianjin zhangjiakou','傅作义部|Fu Zuoyi’s forces|傅作義軍','十二月中旬 · 平津|Mid-December · Beiping and Tianjin|十二月中旬・平津',
  '编注叙述，十二月中旬，傅作义部在北平、天津、张家口等处被围。图上列三个仍有守军的城市。再翻一月的图，才能看见交防以后的局面。|The note describes Fu Zuoyi’s forces as encircled by mid-December. Three of the cities they still held are marked here. The January map shows the later handover.|編者注によれば、十二月中旬に傅作義軍は北平、天津、張家口などで包囲された。印はまだ守備隊がいた三都市。一月の図では交替後の様子が分かる。',[],['v4-46',17]),
 pin('letter48','redArmy','xuzhou','淮海战场|Huaihai|淮海戦域','徐州一带 · 写信之时|Near Xuzhou · The surrender letter|徐州周辺・投降勧告の時',
  '十二月十七日，中原、华东两个解放军司令部联名劝杜聿明等投降。此时战役还没有结束。点标徐州这个地名，战场要大得多。|On 17 December two PLA headquarters called on Du Yuming and others to surrender. The campaign was still under way. Xuzhou locates a much larger theatre of fighting.|十二月十七日、中原と華東の二つの解放軍司令部は連名で杜聿明らに降伏を求めた。戦役の途中である。印は広域に及ぶ戦場の中心地、徐州を示す。',[],['v4-43',7])
])

const rail46=chart('jul46','1946.07','东北城镇|Northeast|東北の都市',[120.62,40.94,130.89,48.22],[
 pin('north46','redArmy','harbin qiqi','东北民主联军|Democratic United Army|東北民主連軍','哈尔滨、齐齐哈尔 · 北满|Harbin and Qiqihar|ハルビン・チチハル',
  '四月间东北民主联军进入哈尔滨、齐齐哈尔。去年十二月的指示提出在北满建立根据地，七月读到的报告里，各座城市已有了不同的归属。|The Communist-led Northeast Democratic United Army entered Harbin and Qiqihar in April. The December directive called for bases in northern Manchuria. By July the cities were in different hands.|四月に東北民主連軍はハルビンとチチハルに入った。前年十二月の指示では北満に根拠地を設けるよう求めた。七月には都市によって支配する側が違っていた。',['harbin','northEast'],['v4-10',8]),
 pin('central46','republic','siping jilin','国民党军|Nationalist forces|国民党軍','四平、长春 · 七月的指示|Siping and Changchun · July directive|四平と長春・七月の指示',
  '七月二十日的文件一开头就提到，四平、长春已被国民党军占领。两处城镇的得失，不能拿来涂满整个东北。|A Communist directive dated 20 July opens by reporting that Nationalist troops had taken Siping and Changchun. The two points do not establish control of the entire region.|七月二十日付の指示は冒頭で国民党軍による四平、長春の占領に触れる。この二都市の状況だけで東北一帯の支配は示せない。',['northEast'],['v4-12',0])
])
export const inserts:Record<string,Era[]>={
 nov31:[villages],oct35:[xian],may38:[occupation(39),occupation(40),occupation(41)],
 oct45:[truce,rail46,spring],feb48:[autumn]
}
