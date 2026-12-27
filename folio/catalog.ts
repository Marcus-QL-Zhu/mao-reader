import {L,type Ref} from '../src/edition'
import {type Lang,type Text,languages} from '../src/book'

export type Words=Text|string
export type Translate=(words:Words)=>string
export const translate=(lang:Lang):Translate=>x=>typeof x==='string'?(x.includes('|')?L(x)[languages.indexOf(lang)]:x):x[languages.indexOf(lang)]
export const report='v1-02'
export type Point=[string,number]
export type Cue={name:Text;at:Point;map:string}
export type Visit={id:string;name:Text;where:Text;when:string;lead:Text;art:string;cues:Cue[];refs:Ref[]}
const h=(name:string,n:number,map='village'):Cue=>({name:L(name),at:[report,n],map})
const c=(name:string,id:string,n:number,map:string):Cue=>({name:L(name),at:[id,n],map})
const v=(id:string,name:string,where:string,when:string,art:string,lead:string,cues:Cue[],refs:Ref[]=[]):Visit=>({id,name:L(name),where:L(where),when,art,lead:L(lead),cues,refs})
export const trail:Visit[]=[
 v('chair','换肩|On his shoulders|駕籠かきの肩','湖南 · 湘乡|Xiangxiang, Hunan|湖南・湘郷','1926–27','shoulder',
 '坐轿的看得见田里做工的人，看不见前头抬轿的那副肩膀。|From inside, you see the people in the fields. The shoulders carrying you are out of sight.|駕籠の中から田で働く人は見える。先棒を担ぐ男の肩は見えない。',
 [h('轿中|Inside|駕籠の中',75),h('掀帘|Curtain|幕を開く',75),h('轿外|Outside|駕籠の外',75),h('原文|Text|本文',75)]),
 v('salt','一包盐|A pinch of salt|一包みの塩','湖南 · 河埠头|Hunan · River wharf|湖南・船着き場','1926–27','salt',
 '长江上打仗，湖南人烧菜的盐先贵了。|Fighting on the Yangtze reaches a Hunan kitchen through the price of salt.|長江の戦火が、塩の値を通して湖南の台所に及んだ。',
 [h('秤盘|The scale|はかり',92),h('断航|Trade cut|途絶',92,'jan27'),h('合伙|Buying together|共同購入',92)],['farmersBank','bankClosed','may21']),
 v('valley','一塘水|Water and rent|ため池と小作料','湖南 · 田垄|Hunan · Paddies|湖南・田の畦','1926–27','valley',
 '收租的人有田。下田的人看着塘坝一天天坏下去。|The landlord takes rent. The family working the fields watches the dam give way.|田の持ち主は小作料を取り、耕す者は堤が崩れていくのを見る。',
 [h('交租|Rent|小作料',39),h('缺水|Downstream|水不足',94),h('出工|Labour|普請',94)]),
 v('march','湘江两岸|Up the Xiang|湘江の両岸','湖南 · 湘潭|Xiangtan, Hunan|湖南・湘潭','1926.06–1927.02','chase',
 '放牛娃在田埂上捉对厮杀，口里喊的是两位军长的名字。|Two herdboys play at war, calling out the names of rival commanders.|畦でいくさごっこをする牛飼いの子が、二人の軍人の名を叫んだ。',
 [h('六月|June|六月',62,'jun26'),h('七月|July|七月',3,'jun26'),h('十月|October|十月',25,'jan27'),h('调查|Survey|調査',1)],['tang','frontHunan','northRoute','marchNorth']),
 v('rice','开船以前|Before the boat sails|船が出る前に','湖南 · 米市|Hunan · Rice market|湖南・米市','1927','grain',
 '一船谷子要运出境。码头上，买米的、卖米的、靠挑担过日子的都到了。|A grain boat is leaving the county. A buyer, a grower and a porter meet at the wharf.|穀物が船で県外に出る。米を買う者、売る者、荷を担いで暮らす者が波止場に集まった。',
 [h('赶集|Market|市へ',38),h('拦船|The decision|出船',38),h('算账|Accounts|勘定',38)]),
 v('hall','门槛|The threshold|敷居','衡山 · 白果|Baiguo, Hengshan|衡山・白果','1927','seated',
 '祠里摆酒，女子向来没有份。这一回，她们结队进来了。|Women had been barred from the clan feast. This time they came together.|一族の宴席に女子の席はなかった。今度は連れ立って入ってきた。',
 [h('门外|Outside|戸外',56),h('入席|At the table|席に着く',56),h('四权|Four powers|四つの権力',56)]),
 v('school','夜学点灯|Night school|夜学の灯','湖南 · 乡村|Rural Hunan|湖南・農村','1927','night',
 '先前有人骂洋学堂。如今为着办夜学，竟同经管祠款的人争了起来。|Some who once cursed the new schools now disputed the use of clan funds to open night classes.|新式の学校を罵っていた人々が、夜学を開こうと、一族の金の使い道を争った。',
 [h('洋学堂|The school|新式学校',90),h('祠款|Clan funds|一族の金',90),h('庙产|Temple property|寺廟の財産',56)]),
 v('office','县署开会|At the county office|県庁での会議','湖南 · 县城|Hunan · County seat|湖南・県城','1927','county',
 '乡里换了人掌权，县署也换了一条办事的路数。|Power changed hands in the villages. County business began to take a different course.|村の実権が移ると、県の役所でも仕事の進め方が変わった。',
 [h('团防|Militia|民団',43),h('议事|Meeting|会議',52),h('讼案|Petitions|訴え',53)]),
 v('judgment','好得很，糟得很|Good or terrible?|「よい」と「ひどい」','湖南 · 调查会|Hunan · Inquiry|湖南・調査会','1927.01–06','meeting',
 '城里乡下，对着同一场风潮，议论相反。农会处罚人的办法，也摆到了调查会上。|Town and country gave contrary accounts of the upheaval. The associations’ punishments were at issue too.|同じ運動でも町と村の評判は正反対だった。農民協会が人を罰する方法も争いになった。',
 [h('两种话|Two views|二つの声',12),h('处罚|Penalties|処罰',31),h('过分|Excess|行き過ぎ',14),h('十四件事|14 measures|十四項目',22)],['may21','bankClosed','split']),
 v('print','渡海的书|Books across the sea|海を渡る本','东京 · 上海|Tokyo · Shanghai|東京・上海','1895–1931','press',
 '东京印的中国革命报刊，旅日学生手里的译本，后来侵入东北的日本军队。这几条路交错在一起。|Chinese revolutionaries printed journals in Tokyo. Students carried translations home. Later, Japanese troops invaded northeast China.|東京で刷られた中国の革命雑誌、留学生の手にした訳書、やがて中国東北部に侵攻した日本軍。それぞれの足跡をたどる。',
 [c('办报|A paper|発刊','v2-23',177,'print'),c('翻译|Translation|翻訳','v4-70',18,'print'),c('侵略|Invasion|侵略','v2-23',38,'nov31')],['minbao','press','tokyo','student','chronology','manifestoChina','manifestoJapan','manifestoStudy','manifestoEnglish','shenyang','taiwanGov','koreaGov']),
 v('mill','两处枪声|Two shootings|二つの銃声','上海 · 纱厂与租界|Shanghai · Mill and settlement|上海・紡績工場と租界','1925.05–06','mill',
 '十五日厂里开枪，三十日街上又开了枪。两笔账要分开算。|On the fifteenth, shots at the mill. On the thirtieth, shots on the street. Two lines of responsibility.|十五日には工場で、三十日には街頭で発砲があった。二つの責任の所在をたどる。',
 [c('厂里|Mill|工場','v1-01',18,'mill'),c('街上|Street|街頭','v2-23',166,'mill'),c('罢工|Strike|スト','v1-01',6,'mill')],['factory','may30','shanghai25','demands']),
 v('border','山上山下|Above and below|山上と山下','湘赣边界|Hunan–Jiangxi border|湘贛境','1928','ridge',
 '井冈山有险可守。山上缺的盐、布、药材，却要从山下挑上来。|The heights of Jinggangshan offered cover. Salt, cloth and medicines had to come up from below.|井岡山は守りやすい地形だが、塩や布、薬は麓から担ぎ上げる。', 
 [c('四围|Surroundings|周囲','v1-03',6,'oct28'),c('立脚|A foothold|足場','v1-03',8,'oct28'),c('供给|Supplies|補給','v1-04',32,'oct28')],['border','firstLaw']),
 v('practice','添两个字|Add a word|一語を加える','湖南 · 延安|Hunan · Yan’an|湖南・延安','1925–37','night',
 '把早年对乡下学堂的意见，拿到十年后《实践论》里再读。|Read an early change of mind about rural schools beside On Practice, ten years later.|農村の学校に対する見方の変化を、十年後の『実践論』と読み合わせる。',
 [h('初见|First look|第一印象',90),c('查访|Inquiry|調査','v1-07',7,'xun30'),c('检验|Test a prediction|予想を確かめる','v1-17',7,'jul37')]),
 v('interview','采访簿|A reporter’s notes|取材手帳','延安|Yan’an|延安','1937.10','interview',
 '一位替英国报纸写稿的新西兰记者，问起八路军放走日本俘虏的事。|A New Zealand correspondent for the British press asks about the Eighth Route Army releasing Japanese prisoners.|英国紙に寄稿するニュージーランド人記者が、八路軍による日本人捕虜の釈放を尋ねた。',
 [c('答话|Policy|方針','v2-05',20,'oct37'),c('追问|Challenge|問い返し','v2-05',24,'oct37'),c('发稿|File|送稿','v2-05',25,'oct37')],['bertram','bridge']),
 v('war','两封急电|Two cables|二通の急電','台儿庄 · 徐州|Tai’erzhuang · Xuzhou|台児荘・徐州','1938.04–06','rail',
 '四月读到捷报，五月读到退兵的消息。两回都在徐州附近。|A victory in April, a retreat in May. Both dispatches concern the same railway junction.|四月には勝報、五月には撤退の知らせ。ともに徐州周辺の戦いである。',
 [c('四月|April|四月','v2-09',4,'apr38'),c('五月|May|五月','v2-09',2,'may38'),c('持久|Long war|持久戦','v2-09',62,'may38')],['april','may','xuzhou']),
 v('stage','台下的人|In the audience|客席の人々','延安|Yan’an|延安','1942.05','stage',
 '同一出戏，写的时候只顾得上同行。戏台搭到村里，台下坐的是挑担种田的人。|A play written with other writers in mind goes to the village. Farmers and porters fill the audience.|仲間の作家を念頭に書いた芝居を村で上演する。客席には農民や荷かつぎがいる。',
 [c('写戏|A script|台本','v3-08',6,'may42'),c('听戏|Listeners|聴き手','v3-08',7,'may42'),c('再写|Rewrite|書き直す','v3-08',19,'may42')]),
 v('observer','两份记录|Two accounts|二つの記録','延安|Yan’an|延安','1944','interview',
 '美国人到延安，给上司写考察报告。九月，枣园又有人为一个战士开追悼会。|American observers sent reports home from Yan’an. In September a soldier’s comrades held a memorial service.|米国の観察員は延安から報告書を送った。九月には一兵士の追悼会が開かれた。',
 [c('观察|Observe|観察','v3-19',2,'sep44'),c('署名|Authors|署名','v3-19',6,'sep44'),c('对读|Compare|読み比べ','v3-19',2,'sep44')],['barrett','service','serviceLater']),
 v('talks','一封家书|A letter home|家への手紙','重庆|Chongqing|重慶','1945.10','river',
 '打了多年的仗，盼到重庆签字。往家写信，有几句话还不能落笔。|After years of war, an agreement in Chongqing. Some promises still cannot go in a letter home.|長い戦争の末、重慶でようやく調印。家への手紙にまだ書けないことがある。',
 [c('签字|Signed|調印','v4-06',9,'oct45'),c('未决|Unsettled|未決','v4-06',0,'oct45'),c('家书|A letter|手紙','v4-06',1,'oct45')],['minutes','agreement','pactDate']),
 v('land','重新分田|Dividing the fields|土地の再分配','解放区|Communist-held areas|解放区','1948','valley',
 '同一部土地法，分到三处乡下去办，轻重缓急各不相同。|One land law, three rural districts. The order and scope of the work differ in each.|同じ土地法でも、三種の農村では実行の手順も範囲も違った。',
 [c('老区|Old areas|旧区','v4-28',1,'feb48'),c('半老区|Intermediate|半旧区','v4-28',2,'feb48'),c('新区|New areas|新区','v4-28',3,'feb48')],['land47']),
 v('lights','上海，换班|Shanghai, change of shift|上海、交替の時刻','上海 · 杨树浦|Shanghai · Yangshupu|上海・楊樹浦','1949.03–05','station',
 '二十四年前，上海的工人叫机器停下来。这一次，人守在电厂里，要叫机器照旧转。|In Shanghai in 1925 workers stopped the machines. Now power workers stay on shift to keep them turning.|二十四年前、上海の工員は機械を止めた。今度は発電所に残って機械を回し続ける。',
 [c('到城里|Into the city|市内へ','v4-58',6,'may49'),c('交接|Handover|引継ぎ','v4-62',3,'may49'),c('电车|Tram|市電','v4-58',8,'may49')],['plant49','may30']),
 v('paper','落笔之前|Before the ink|筆を執る前に','北平 · 华盛顿|Beiping · Washington|北平・ワシントン','1949.08–09','paper' ,
 '美国白皮书发表了。中国革命的由来，两地各有一篇文章。翻回先前走过的地方，自己写几句。|After the US White Paper appeared, two writers debated the origins of the Chinese revolution. Look back and write your own account.|米国白書の発表を受け、中国革命の起源をめぐる議論が交わされた。歩いてきた土地を振り返り、自分の考えを書く。',
 [c('白皮书|White Paper|白書','v4-70',2,'aug49'),c('反驳|Reply|反論','v4-70',4,'aug49'),c('落笔|Write|執筆','v4-70',18,'aug49')],['whitePaper','letter','revolution'])
]
export const chapters=[
 {first:0,until:9,name:L('从湖南五县读起|Across five counties|湖南の五県を歩く'),time:'1926–27'},
 {first:9,until:13,name:L('回到开头 · 城市与乡村|Rewind · Town and country|時を戻す・都市と農村'),time:'1905–37'},
 {first:13,until:17,name:L('抗战中的人们|Lives at war|抗日戦争を生きる'),time:'1937–44'},
 {first:17,until:21,name:L('抗战胜利以后|After Japan’s surrender|抗日戦争の勝利後'),time:'1945–49'}]
export const seat=(key:string)=>Math.max(0,trail.findIndex(s=>s.id===key))
export const nearby=(id:string,at:number)=>trail.flatMap((s,i)=>s.cues.flatMap((q,j)=>q.at[0]===id&&q.at[1]===at&&s.cues.findIndex(r=>r.at[0]===id&&r.at[1]===at)===j?[{visit:i,step:j}]:[]))
export const safe=(n:number,min=0,max=1)=>Math.min(max,Math.max(min,Number.isFinite(n)?n:min))
export const stops=[0,.375,.69,1]
export const phase=(p:number)=>p<.15?0:p<.54?1:p<.85?2:3
// The black shutter and the moving sheet are transitions. Do not park the reader inside them.
export function restAt(value:number){
 const p=safe(value)
 return p>.418&&p<.63||p>.748?stops[phase(p)]:p
}
