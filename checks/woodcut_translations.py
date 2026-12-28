"""Regression tests against the supplied Chinese text. These are not an accuracy certificate."""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from scripts.proof import screen

# Stable terms known to cross the map, the reading pane and the introductions.
terms = [
    ('宋庆龄', 'Soong Ching Ling', '宋慶齢'),
    ('畑俊六', 'Hata Shunroku', '畑俊六'),
    ('北宁', 'Beining|Beiping–Shenyang', '北寧'),
    ('中长路|中长、北宁', 'Chinese Changchun', '中国長春|中長'),
    ('参政会', "People[’']s Political Council", '参政会'),
    ('政治协商会议|政协', 'Political Consultative Conference', '政治協商会議|政協'),
    ('国民大会', 'National Assembly', '国民大会'),
    ('联合政府', 'coalition government', '連合政府'),
    ('张荫梧', 'Zhang Yinwu', '張蔭梧'),
    ('秦启荣', 'Qin Qirong', '秦啓栄'),
    ('党八股', 'stereotyped Party writing', '党八股'),
    ("五四运动", "May (Fourth|4)", "五[・四一]"),
    ("十月革命", "October", "十月|10月"),
    ("红军", "Red Arm|Red troop|Red force", "紅軍|赤軍"),
    ("八路军", "Eighth Route|8th Route", "八路軍|第八路"),
    ("孙中山", "Sun Yat|Sun Yatsen", "孫文|孫中山"),
    ("延安", "Y[ea]n[ ’'-]?an", "延安"),
    ("周恩来", "Zhou En|Chou En", "周恩来"),
    ("林彪", "Lin Biao|Lin Piao", "林彪"),
    ("彭德怀", "Peng De|Peng Te", "彭徳懐|彭德懐|彭徳怀"),
    ("刘少奇", "Liu Shao", "劉少奇"),
    ("博古", "Bo Gu|Bogu|Po Ku", "博古"),
    ("秦邦宪", "Qin Bangxian", "秦邦憲"),
    ("张涤非", "Zhang Difei", "張滌非"),
    ("共产国际", "International|Comintern", "インタ[ーナ]|コミンテルン|共産国際|防共協定"),
    ("斯大林格勒", "Stalingrad", "スターリングラード"),
    ("季米特洛夫", "Dimitrov", "ディミトロフ"),
    ("正[规規]旅", "brigad", "旅団"),
    ("解放军", "Liberation Army|Liberation Armies|PLA", "解放軍"),
    ('个旅|[一二三四五六七八九十半]旅|整旅|旅[长团部]|后调旅', 'brigad', '旅団'),
    ('胡宗南', 'Hu Zongnan', '胡宗南'),
    ('临汾', 'Linfen', '臨汾'),
    ('第七次全国代表大会|第七次大会', 'Seventh', '第七|第7|第七次'),
    ('张辉瓒', 'Zhang Huizan', '張輝瓚|張輝瓉'),
    ('陈赓', 'Chen Geng', '陳賡|陳庚'),
    ('陕北', 'north.*Shaanxi', '陝北|陝西.*北'),
    ('新四军', r'New (?:Fourth|4th) Arm(?:y|ies)', r'新(?:四|第四|編第四)軍'),
    ('皖南', r'southern Anhui|Anhui.s south|south of Anhui|south Anhui', r'皖南|安徽.*南'),
    ('冈村宁次', 'Okamura Yasuji', '岡村寧次'),
    ('四平(?:街|市|、|地|战|。|，)', 'Siping|Ssu-ping', '四平'),
    ('东北野战军', 'North.?east Field Army', '東北野戦軍'),
    ('华东野战军', 'East China Field Army', '華東野戦軍'),
    ('济南', 'Jinan|Tsinan', '済南|濟南'),
    ('福建', 'Fujian|Fukien', '福建'),
    ('顾祝同', 'Gu Zhutong', '顧祝同'),
    ('李先念', 'Li Xiannian', '李先念'),
    ('四亿七千五百万', r'475 million|four hundred (?:and )?seventy.five million', '四億七千五百万|4億7500万'),
    ('巴西会议', 'Baxi Conference', '巴西会議'),
    ('张闻天', 'Zhang Wentian', '張聞天'),
    ('北平(?!原|津)', 'Beiping|Peiping', '北平'),
    ('热河', 'Rehe', '熱河'),
    ('察哈尔', 'Chahar', '察哈爾|チャハル|チャハール'),
    ('绥远', 'Suiyuan', '綏遠'),
    ('陇海', 'Longhai', '隴海'),
    ('井冈山', 'Jinggang', '井岡山'),
    ('何应钦', 'He Yingqin', '何応欽'),
    ('宋子文', 'T. ?V. ?Soong', '宋子文'),
    ('孔祥熙', 'H. ?H. ?Kung', '孔祥熙'),
    ('张治中', 'Zhang Zhizhong', '張治中'),
    ('陈炯明', 'Chen Jiongming', '陳炯明'),
    ('实事求是', 'truth from facts', '実事求是'),
    ('长冈', 'Changgang', '長岡'),
    ('雇农', 'farm labourers?|farmhand', '雇農|農業労働者'),
    ('佃农', 'tenant', '小作|佃農'),
    ('买办', 'comprador', '買弁'),
    ('减租', r'\brent', '小作|地代|減租'),
    ('三三制', 'three.thirds', '三三制'),
    ('游击', 'guerrill|guerill|partisan', '遊撃|ゲリラ'),
    ('土地革命', 'land revolution|agrarian revolution|agrarian war', '土地革命'),
    ('地主阶级', 'landlords?|landown', '地主'),
    ('帝国主义', 'imperialis|imperial power', '帝[国國]主義|米帝|日帝'),
    ('不抵抗政策', 'non.resistance', '不抵抗政策|不抵抗の政策'),
    ('新民主主义', 'new.?democ', '新民主主義|新しい民主主義'),
    ('闻一多', 'Wen Yiduo', '聞一多'),
    ('鲁涤平', 'Lu Diping', '魯滌平'),
    ('陈独秀', 'Chen Duxiu', '陳独秀'),
    ('鲁迅', 'Lu Xun', '魯迅'),
    ('李大钊', 'Li Dazhao', '李大釗'),
    ('白求恩', 'Bethune', 'ベチューン'),
    ('西安事变', 'Xi.an Incident', '西安事変'),
    ('陈毅', 'Chen Yi', '陳毅'),
    ('卢沟桥', 'Lugou|Marco Polo', '盧溝橋'),
    ('南京', 'Nanjing|Nanking', '南京'),
    ('辩证唯物', 'dialectical material', '弁証法?的?唯物'),
    ('唯物', 'materialis', '唯物'),
    ('唯心', 'idealis', '観念|唯心'),
    ('辩证法', 'dialectic', '弁証'),
    ('刘伯承', 'Liu Bocheng', '劉伯承'),
    ('谭震林', 'Tan Zhenlin', '譚震林'),
    ('粟裕', 'Su Yu', '粟裕'),
    ('朱德', 'Zhu De|Chu Teh', '朱徳|朱德'),
]

# Anchor each check to the passage, including the original units. Avoid converting
# rhetorical examples and period estimates into statements of historical fact.
samples = [
    ('v1-05', 0, '若不彻底纠正.*担负不起来', 'unless.*corrected.*unable', '正さなければ.*担うことができない'),
    ('v1-07', 1, '一点也不野蛮.*现实情况和历史情况', 'Not in the least.*neither.*nor its history', '少しも乱暴ではない.*現状も歴史も調べておらず'),
    ('v2-34', 0, '欧美派.*继续抗日', 'Europe and America can still carry', '欧米派.*まだ抗日を続けられる'),
    ('v3-09', 8, '柳宗元.*黔之驴', 'Liu Zongyuan.*The Donkey of Qian', '柳宗元.*黔の驢馬.*ロバ'),
    ('v3-17', 0, '这支军队也要当两支用.*一方面打仗，一方面生产', 'both to fight and to produce', '戦闘と生産の両方ができ'),
    ('v3-20', 0, '畑俊六，派遣代表到奉化', 'Hata Shunroku, sent representatives to Fenghua', '畑俊六は、奉化に代表を派遣'),
    ('v4-37', 0, '此次再克洛阳.*可能巩固', 'have recaptured Luoyang.*may be able to hold', '洛陽.*再び攻略した。.*確保できるかもしれない'),
    ('v4-46', 0, '张家口、新保安、怀来.*一○四军', 'Zhangjiakou, Xinbao.an and Huailai.*104th', '張家口、新保安、懐来.*第百四軍'),
    ('v4-58', 2, '辽沈、淮海、平津.*天津、北平、绥远.*绥远', 'Liaoshen, Huaihai and Pingjin.*Tianjin.*Beiping.*Suiyuan.*Suiyuan', '遼瀋、淮海、平津.*天津、北平、綏遠.*綏遠'),
    ('v4-66', 19, '八月五日.*美国与中国的关系.*七月三十日', 'United States Relations With China.*5 August 1949.*30 July 1949', '八月五日.*アメリカと中国の関係.*七月三十日'),
    ('v4-70', 19, '被艾奇逊们所傲视的西方', 'Acheson and his like are so proud', 'アチソンらが鼻にかけている西洋'),
    ('v1-04', 37, '不是没有.*少极了.*不喜欢麻烦的民主制度', 'do exist.*rare.*dislike the trouble', 'ないわけではない.*少ない.*手間のかかる民主的な制度を好まない'),
    ('v2-01', 1, '第二日.*七月八日', '8 July.*day after.*Lugou Bridge', '盧溝橋事変.*翌日.*七月八日'),
    ('v2-08', 106, '应该集中的不集中.*应该分散的不分散', 'ought to be centralized is left decentralized.*ought to be decentralized is kept', '集中すべき権限を集中しない.*分散すべき権限を分散しない'),
    ('v2-18', 16, '张荫梧.*秦启荣.*蒋委员长', 'Zhang Yinwu.*Qin Qirong.*Chairman Chiang', '張蔭梧.*秦啓栄.*蒋委員長'),
    ('v3-16', 0, '十一中全会.*三届二次国民参政会', 'Eleventh Plenary Session.*Second Session of the Third People.s Political Council', '第十一回中央総会.*第三期国民参政会第二回会議'),
    ('v3-16', 4, '十一中全会.*三届二次国民参政会', 'Kuomintang Central Executive Committee.*Second Session of the Third People.s Political Council', '第十一回中央総会.*第三期国民参政会の第二回会議'),
    ('v3-16', 14, '国民大会.*蒋介石先生', 'National Assembly.*Mr Chiang Kai-shek', '国民大会.*蒋介石先生'),
    ('v3-25', 2, '反映了中国人民的基本要求.*民主的联合政府', 'give expression to the fundamental demands.*democratic coalition government', '中国人民の基本的な要求を反映.*民主的な連合政府'),
    ('v4-17', 23, '国民党政府.*司徒雷登.*政治协商会议.*国共谈判完全破裂', 'Kuomintang government.*John Leighton Stuart.*Political Consultative Conference.*breakdown', '国民党政府.*スチュアート.*政治協商会議.*国共交渉の全面的な決裂'),
    ('v3-10', 1, '勃鲁齐区.*刻赤.*斯大林格勒', 'Brauchitsch.*Kerch.*Stalingrad', 'ブラウヒッチ.*ケルチ.*スターリングラード'),
    ('v3-14', 13, '张涤非.*六月十二日.*二十五天.*九个人.*十分钟', 'Zhang Difei.*June 12.*twenty-five days.*nine people.*ten minutes', '張滌非.*六月十二日.*二十五日.*九人.*十分間'),
    ('v4-22', 3, '二百二十多个正规旅.*菏泽、临沂、延安、烟台', '220 regular brigades.*Heze, Linyi, Yan.an, Yantai', '二百二十個旅団.*菏沢、臨沂、延安、煙台'),
    ('v2-25', 5, '一九三七年.*一九三八年初.*河北省唐县', '1937.*early in 1938.*Tang County, Hebei', '一九三七年.*一九三八年の初め.*河北省唐県'),
    ('v2-26', 1, '文化人和青年学习', 'young students', '青年学生'),
    ('v3-06', 34, '外来干部.*陕北.*五六年.*土包子', 'cadres who come from outside.*northern Shaanxi for five or six years.*country bumpkins', 'よそから来た幹部.*陝北.*五、六年.*田舎者'),
    ('v3-08', 55, '上海亭子间.*法捷耶夫的《毁灭》', 'little back rooms.*Shanghai.*Fadeyev’s The Rout', '上海の亭子間.*ファジェーエフの『壊滅』'),
    ('v3-08', 71, '法捷耶夫.*毁灭.*鲁迅', 'Alexander Fadeyev.*The Rout.*Lu Xun', 'ファジェーエフ.*『壊滅』.*魯迅'),
    ('v4-16', 21, '八个旅.*一百个旅', 'eight Kuomintang brigades.*a hundred brigades', '八個旅団.*百個旅団'),
    ('v4-33', 4, '一百六十多个旅.*九十个旅', '160-odd brigades.*some ninety', '百六十余個旅団.*約九十個旅団'),
    ('v4-48', 1, '九十七个旅.*九十四个旅.*一百四十七个师.*一百一十一个整师', '97 brigades.*46 whole brigades.*94 brigades.*50 whole brigades.*147 divisions.*111 whole divisions', '九十七個旅団.*四十六個.*九十四個旅団.*五十個.*百四十七個師団.*百十一個'),
    ('v4-67', 14, '没有美国就不能活命吗', 'can it be that we cannot live without the United States', 'アメリカがなければ生きていけないとでもいうのか'),
    ('v1-03', 10, '在湘鄂赣三省的地位', 'Hunan, Hubei and Jiangxi', '湖南・湖北・江西'),
    ('v1-07', 23, '^雇农$', '^Farm labourers$', '^雇農$'),
    ('v2-02', 41, '减租减息。', 'Reduce land rents and interest rates', '小作料と利息を引き下げる'),
    ('v2-26', 14, '(新民主主义.*){3}', '(New Democracy.*){3}', '(新民主主義.*){3}'),
    ('v2-26', 108, '一一　新民主主义的文化', 'XI[.] The culture of New Democracy', '十一　新民主主義の文化'),
    ('v3-25', 22, '不抵抗政策.*没有给任何援助', 'non-resistance.*non-resistance, gave none', '不抵抗政策.*なんの援助も与えな'),
    ('v4-12', 3, '解以自卫战争粉碎蒋介石的进攻决土地问题', 'in settling the land question', '土地問題を解決するにあたって'),
    ('v4-14', 1, '粟谭军.*一个半旅.*刘邓军', 'Su Yu and Tan Zhenlin.*brigade and a half.*Liu Bocheng and Deng Xiaoping', '粟裕・譚震林.*一個旅団半.*劉伯承・鄧小平'),
    ('v4-14', 6, '胶济、津浦.*陇海路汴徐线.*同蒲路', 'Qingdao–Jinan and Tianjin–Pukou.*Kaifeng–Xuzhou.*Longhai.*Tongpu', '膠済、津浦.*隴海.*開封・徐州.*同蒲'),
    ('v4-14', 7, '一团一营一连', 'regiment, battalion or company', '一個連隊、一個大隊、一個中隊'),
    ('v4-14', 11, '整编师恢复为军，旅改称师', 'reorganised divisions corps.*brigades divisions', '整編師団をふたたび軍に戻し、旅団を師団'),
    ('v4-42', 0, '政治局委员七人.*十四人.*十人', 'Seven members.*Fourteen.*ten', '政治局委員七人.*十四人.*十人'),
    ('v4-52', 0, '南京.*中央通讯社一月二十六日', 'January 26.*Central News Agency.*Nanjing', '南京.*中央通信社.*一月二十六日'),
    ('v4-53', 0, '二十八日.*三十一日', '31st.*28th', '二十八日.*三十一日'),
    ('v4-55', 0, '济南.*四个多月.*沈阳.*三个多月', 'four months.*Jinan.*three.*Shenyang', '済南.*四か月あまり.*瀋陽.*三か月あまり'),
    ('v4-56', 0, '一月一日.*和平攻势', 'peace offensive on January 1', '一月一日.*和平攻勢'),
    ('v4-57', 13, '拒绝先行停战.*元旦文告', 'refusing a ceasefire in advance.*New Year.s message', '先に停戦することを拒んだ.*元日の告示'),
    ('v4-59', 17, '第七届中央委员会第二次全体会议.*结论', 'concluding remarks.*Second Plenary Session of the Seventh Central Committee', '第七期中央委員会第二回全体会議.*結論'),
    ('v4-61', 9, '张治中.*半个月.*四月二十日.*拒绝', 'Zhang Zhizhong.*half a month.*April 20.*rejected', '張治中.*半月.*四月二十日.*拒否'),
    ('v4-61', 10, '两年又九个半月.*八项条件', 'two years and nine and a half months.*eight terms', '二年九か月半.*八条件'),
    ('v4-61', 58, '湖口.*江阴.*马步芳.*刘文辉.*潘文华', 'Hukou.*Jiangyin.*Ma Bufang.*Liu Wenhui.*Pan Wenhua', '湖口.*江陰.*馬歩芳.*劉文輝.*潘文華'),
    ('v4-63', 0, '两艘航空母舰', 'two aircraft carriers', '航空母艦二隻'),
    ('v4-63', 3, '一两艘航空母舰', 'one or two aircraft carriers', '一、二隻の航空母艦'),
    ('v4-69', 20, '皮尔逊.*北平.*北京大学.*沈崇', 'Shen Chong.*Peking University.*Beiping.*Pierson', '北平.*ピアソン.*北京大学.*沈崇'),
    ('v4-70', 2, '艾奇逊.*增加了一倍', 'Acheson.*population doubled', 'アチソン.*人口.*二倍に増え'),
    ('v1-02', 14, '请客吃饭.*不是.*暴动', 'dinner party.*uprising', 'ごちそう.*暴動'),
    ('v1-04', 19, '五分大洋.*两角.*四角', 'five fen in silver.*two jiao.*four', '銀貨五分.*二角.*四角'),
    ('v1-06', 0, '乡赤卫队.*地方红军.*正规红军', 'township Red Guards.*local.*regular units of the Red Army', '郷の赤衛隊.*地方紅軍.*正規紅軍'),
    ('v1-09', 1, '管公堂.*收学租', 'communal estates.*rent on school lands', '公有地.*学田'),
    ('v1-13', 21, '一着不慎.*有决定意义', 'One careless move.*decides the issue', '一手を誤れば全局を失う.*全局の勝敗を左右する一手'),
    ('v1-10', 3, '百分之十五（一成半）', '15 percent higher', '十五パーセント（一割五分）'),
    ('v1-13', 188, '走七百里，打五个仗', 'seven hundred li, fought five battles', '七百里.*五つの戦い'),
    ('v1-13', 222, '作战线的不固定', 'battle lines shift', '作戦線が固定しない'),
    ('v1-17', 8, '梨子的滋味', 'taste of a pear', '梨の味'),
    ('v1-17', 10, '自在的阶级.*自为的阶级', 'class in itself.*class for itself', '即自的階級.*対自的階級'),
    ('v2-09', 75, '决定的因素是人不是物', 'people, not things', '人間であって物ではない'),
    ('v2-02', 34, '朝鲜和日本国内的工农', 'workers and peasants of Korea and of Japan itself', '朝鮮と日本国内の労働者・農民'),
    ('v2-06', 57, '复兴社.*　团', 'Revival Society.*CC Clique', '復興社.*CC団'),
    ('v2-07', 1, '国内和平开始时.*债', 'when domestic peace began.*debts already cancelled', '国内に和平が訪れた時点.*債務'),
    ('v2-11', 1, '为了更好的一跃而后退', 'step back for a better leap', 'よりよく跳ぶために一歩退く'),
    ('v2-11', 5, '先奏后斩.*先斩后奏.*斩而不奏.*不斩不奏',
     'report first, act afterwards.*act first, report afterwards.*act.*make no report.*neither act nor report',
     '先に報告し、あとで実行.*先に実行し、あとで報告.*実行はするが当分報告しない.*実行も報告もしない'),
    ('v2-14', 6, '延安.*孔夫子.*延安', 'Yan.an.*Confucius.*Yan.an', '延安.*孔子.*延安'),
    ('v2-17', 1, '张伯伦、达拉第.*包围', 'Chamberlain, Daladier.*ring', 'チェンバレン、ダラディエ.*包囲'),
    ('v2-19', 4, '诺蒙坎.*张高峰', 'Nomonhan.*Zhanggaofeng', 'ノモンハン.*張高峰'),
    ('v2-19', 17, '张高峰，即张鼓峰', 'Zhanggaofeng.*Zhanggufeng', '張高峰.*張鼓峰'),
    ('v2-37', 17, '二五减租.*倒四六分.*倒三七分', 'quarter off the rent.*four to six.*three to seven.*larger share going to the tenant', '二割五分.*小作人六割.*小作人七割'),
    ('v2-39', 0, '　系和政治系.*　系和复兴系.*　系内部', 'CC clique.*Political Study Group.*CC clique.*Revival group.*CC clique', 'CC系と政学系.*CC系と復興系.*CC系の内部'),
    ('v2-39', 2, '两个十二条.*第一个十二条', 'two sets of twelve points.*first set of twelve points', '二組の十二か条.*第一の十二か条'),
    ('v2-40', 4, '佳电.*桂系', 'Jia.*telegram.*Guangxi clique', '佳電.*広西派'),
    ('v2-40', 17, '一九四○年十一月九日.*何应钦.*白崇禧', 'November 9, 1940.*He Yingqin and Bai Chongxi', '一九四〇年十一月九日.*何応欽.*白崇禧'),
    ('v3-01', 4, '先生.*我给他们当学生', 'my dear and honoured teachers.*As their pupil', '敬愛する先生.*弟子の私'),
    ('v3-02', 23, '实事求是.*内部联系.*规律性', 'seeking truth from facts.*connections.*laws', '実事求是.*内的なつながり.*法則性'),
    ('v3-07', 11, '—ㄣ—.*人彡.*对牛弹琴', '—ㄣ—.*人彡.*playing the lute to a cow', '—ㄣ—.*人彡.*牛に向かって琴を弾く'),
    ('v3-08', 6, '两千册.*六千册.*一万多', 'two thousand copies.*six thousand.*more than ten thousand', '二千部.*六千部.*一万人をこえる'),
    ('v3-08', 7, '手是黑的.*脚上有牛屎', 'hands might be black.*cow dung', '手は真っ黒.*牛の糞'),
    ('v3-13', 3, '从群众中来，到群众中去', 'from the masses, to the masses', '大衆のなかから、大衆のなかへ'),
    ('v3-14', 1, '两个集团军.*一个用于防守.*两个军', 'Two of these army groups.*Only one guards.*two have been moved', '二個集団軍.*一個集団軍.*二個軍'),
    ('v3-15', 2, '各方面只批评自己，不批评对方', 'Each side is to criticise itself alone', 'どの側も自分のことだけを批判し、相手を批判しない'),
    ('v3-18', 45, '重庆《新华日报》.*延安《解放日报》', 'Xinhua Daily in Chongqing.*Liberation Daily in Yan.an', '重慶の『新華日報』.*延安の『解放日報』'),
    ('v3-20', 1, '七十七万五千人.*华南', '775,000 men.*southern China', '七十七万五千.*華南'),
    ('v3-21', 1, '不卫生.*秦腔.*秧歌.*百分之九十', 'unhealthy habits.*Qin opera.*yangge dance.*nine out of every ten', '不衛生.*秦腔.*秧歌.*九割'),
    ('v3-23', 1, '每日.*五钱油和盐.*一斤菜.*每月斤半肉', 'five qian of oil and salt.*one jin of vegetables a day.*a jin and a half of meat a month', '一日に油と塩が五銭.*野菜が一斤.*ひと月に肉が一斤半'),
    ('v3-30', 3, '白劳德.*德黑兰.*福斯特', 'Earl Browder.*Teheran.*William Z. Foster', 'アール・ブラウダー.*テヘラン.*フォスター'),
    ('v3-31', 0, '八月八日.*一万万', 'August 8.*100 million', '八月八日.*一億'),
    ('v4-01', 0, '苏联参战.*百万红军', 'Soviet Union.*million men of the Red Army', 'ソ連の参戦.*百万の赤軍'),
    ('v4-02', 2, '一万万以上.*百分之五十六.*百分之九十五', '100 million.*56 per cent.*95 per cent', '一億人以上.*五十六パーセント.*九十五パーセント'),
    ('v4-03', 12, '八月十六日.*投降协定尚未签字.*尼米兹', 'August 16.*instrument of surrender has not been signed.*Nimitz', '八月十六日.*降伏文書の調印もなければ.*ニミッツ'),
    ('v4-06', 1, '三万八千.*三万一千.*三万五千.*两千.*一千', '38,000.*31,000.*35,000.*2,000.*1,000', '三万八千.*三万一千.*三万五千.*二千.*千は散り'),
    ('v4-06', 11, '北平.*第三种解决方案.*过半数.*第四种解决方案', 'Beiping.*a third.*more than half.*a fourth', '北平.*第三の解決案.*過半数.*第四の解決案'),
    ('v4-13', 4, '经济上可能支持', 'Strong.*afford to hold out', 'ストロング.*経済的に'),
    ('v4-13', 18, '纸老虎.*大规模屠杀', 'Mao.*paper tiger.*mass slaughter', '毛沢東.*張り子の虎.*大量殺戮'),
    ('v4-13', 23, '中国通讯.*人类的五分之一', 'Letters from China.*One-Fifth of Mankind', '中国通信.*人類の五分の一'),
    ('v4-15', 0, '斯蒂尔问.*调解', 'Steele.*mediate', 'スティール.*調停'),
    ('v4-23', 4, '借东西要还.*损坏东西要赔.*不虐待俘虏', 'Return what you borrow.*Pay for any damage.*Never ill-treat prisoners', '借りたものは返す.*壊したものは弁償.*捕虜を虐待しない'),
    ('v4-24', 7, '百分之八左右.*百分之七十至八十.*百分之九十以上', '8 per cent.*70 to 80 per cent.*90 per cent', '八パーセント前後.*七割から八割.*九割以上'),
    ('v4-24', 11, '一百万万至二百万万美元.*买办的', '10 billion and 20 billion US dollars.*comprador', '百億ないし二百億ドル.*買弁的'),
    ('v4-25', 2, '每两个月.*一千字.*两千字.*单月的上旬', 'two months.*a thousand Chinese characters.*two thousand.*first ten days of odd-numbered months', '二か月.*千字.*二千字.*奇数月の上旬'),
    ('v4-26', 10, '五年以上.*三年以上', 'at least five full years.*at least three full years', '満五年以上.*満三年以上'),
    ('v1-08', 1, '七斤.*十二两', 'seven jin.*twelve liang', '七斤.*十二両'),
    ('v2-09', 169, '津浦铁路和台潍', 'Tianjin–Pukou Railway.*Tai’erzhuang–Wei County', '津浦鉄道.*台児荘.*濰県.*台児荘で敗れた日本軍'),
    # The supplied Chinese edition prints 遵议 here. Its parallel passages and the translations use 遵义.
    ('v2-10', 29, '遵[议义]会议.*巴西会议.*延安会议', 'Zunyi Conference.*Baxi Conference.*Yan.an Conference', '遵義会議.*巴西会議.*延安会議'),
    ('v2-35', 13, '新四军.*新四军', 'New Fourth Army.*New Fourth Army', '新四軍'),
    ('v2-38', 1, '新编第四军.*叶挺', 'New Fourth Army.*Ye Ting', '新編第四軍.*葉挺'),
    ('v2-38', 2, '发言人.*新华社', 'spokesman.*Xinhua', '報道官.*新華社'),
    ('v4-07', 2, '皖北.*皖北', 'northern Anhui.*northern Anhui', '皖北.*皖北'),
    ('v4-21', 0, '九十七个半旅.*七十八万.*三十四万.*一百十二万', '97½ brigades.*780,000.*340,000.*1,120,000', '九十七個旅団半.*七十八万.*三十四万.*百十二万'),
    ('v4-21', 5, '一百五十万.*一百二十万.*一百万.*三百七十万', '1,500,000.*1,200,000.*1,000,000.*3,700,000', '150万.*120万.*100万.*370万'),
    ('v4-21', 12, '华东野战军.*华东野战军.*东北野战军', 'East China Field Army.*Northeast Field Army', '華東野戦軍.*華東野戦軍.*東北野戦軍'),
    ('v4-34', 2, '五千万', '50 million', '五千万'),
    ('v4-34', 3, '一百三十二万二千.*一百一十六万八千', '1,322,000.*1,168,000', '百三十二万二千.*116万8000'),
    ('v4-34', 4, '一百零一万.*四百三十万五千', r'1,010,000.*4\.305 million', '百一万人.*四百三十万五千'),
    ('v4-40', 1, '五年左右.*一九四六年七月', 'five years.*July 1946', '五年.*一九四六年七月'),
    ('v4-40', 8, '一百零三万', r'(?:1\.03 million|1,030,000)(?![\d,])', '百三万'),
    ('v4-42', 2, '步枪近九十万.*二千零九', '900,000 rifles.*2,009', '小銃90万.*2009'),
    ('v4-42', 4, '五万人.*一万人', '50,000 members.*10,000', '五万.*一万'),
    ('v4-42', 10, '三百零九万.*二百四十四万.*三百六十五万', '3,090,000.*2,440,000.*3,650,000', '三百零九万.*二百四十四万.*三百六十五万'),
    ('v4-42', 11, '一百九十八万.*一百七十四万二千.*二十三万八千', '1,980,000.*1,742,000.*238,000', '百九十八万.*百七十四万二千.*二十三万八千'),
    ('v4-43', 13, '五十五万五千多', '555,000', '55万5000'),
    ('v4-49', 7, '三百多万.*六百多万.*三千多万.*六千多万', 'three million.*six million.*thirty million.*sixty million', '三百余万.*六百余万.*三千余万.*六千余万'),
    ('v4-58', 4, '五万三千.*二百一十万.*二百一十万', '53,000.*2,100,000.*2,100,000', '五万三千.*二百一十万.*二百一十万'),
    ('v4-69', 3, '四千一百九十万', r'41\.9 million', '四千一?百九十万ドル'),
    ('v4-69', 6, '四十五亿余.*五十九亿一千四百余万', r'over 4\.5 billion.*over 5\.914 billion', '四十五億余.*五十九億一千四百余万'),
]


def read(lang, v):
    return json.loads((ROOT / 'folio/web/texts' / f'{lang}{v}.json').read_text(encoding='utf-8'))


def check():
    problems, corpus = [], {}
    checked = 0
    for v in range(1, 5):
        zh, en, ja = [read(lang, v) for lang in ('zh', 'en', 'ja')]
        for name, blocks in zh.items():
            for i, (_, original) in enumerate(blocks):
                english, japanese = en[name][i], ja[name][i]
                corpus[name, i] = (original, english, japanese)
                key = f'{name}/{i}'
                for lang, text in [('en', english), ('ja', japanese)]:
                    loc = f'{key}/{lang}'
                    problems.extend((loc, m) for m in screen(loc, original, text))
                    if re.search('No translation available|as an AI|unable to translate|中中原|〔[a-z]+〕', text, re.I):
                        problems.append((loc, 'placeholder or broken text'))
                    if '*' in text:
                        problems.append((loc, 'check unrendered Markdown emphasis'))
                if re.search(r'我們|這一点|於是|布爾|由於其|参見|第3回第2回|國民參政|国民国民|〔\d+〕指一九', japanese):
                    problems.append((key, 'check mixed-language fragment or session number'))
                if re.search('Comrade Chiang', english, re.I) and '蒋同志' not in original:
                    problems.append((key, 'check form of address'))
                if re.search('及其|私党|我々党|私たち党|个性|法西[ス斯]|季[米ミ]トロフ|スターリン格|共産党国第', japanese):
                    problems.append((key, 'check Japanese wording'))
                if re.search('福岡|ブラジア会議|安南事変|延寧会議|延継|ノモンカン', japanese):
                    problems.append((key, 'misidentified place'))
                # The text about stereotyped Party writing intentionally discusses ABCD.
                if re.search('[가-힣]', japanese):
                    problems.append((key, 'unexpected Hangul in the Japanese draft'))
                fragments = re.findall('[A-Za-z]{4,}', japanese)
                if fragments and not (name == 'v3-07' and i == 13 and fragments == ['ABCD', 'abcd']):
                    problems.append((key, f'check Latin words in Japanese: {fragments}'))
                if '冈村宁次' in original and re.search('Okamura (?:Nagata|Minoru|Nishijima|Nagao)|Gangmura Ayu|Anami Korechika',english):
                    problems.append((key, 'inconsistent personal name'))
                for cn, a, b in terms:
                    if not re.search(cn, original):
                        continue
                    checked += 1
                    if not re.search(a, english, re.I) or not re.search(b, japanese, re.S):
                        problems.append((key, cn))
    # Compare whole endnotes, ignoring only the printed number at their start.
    # Exclude volume-dependent directions such as "see this volume".
    notes = {}
    for key, row in corpus.items():
        if not re.match(r'^〔\d+〕', row[0]):
            continue
        z, e, j = [re.sub(r'^〔\d+〕\s*', '', line).strip() for line in row]
        if len(z) >= 16 and '见本' not in z:
            notes.setdefault(z, []).append((key, e, j))
    repeated = [group for group in notes.values() if len(group) > 1]
    pairs = (len(repeated), sum(map(len, repeated)))
    if pairs != (70, 212):
        problems.append(('endnotes', f'check repeated notes: {pairs}'))
    for group in repeated:
        for col, lang in [(1, 'en'), (2, 'ja')]:
            if len({row[col] for row in group}) > 1:
                problems.append((str([row[0] for row in group]), f'inconsistent note in {lang}'))

    # The final draft in note 1 has four distinct levels, with local numbering
    # restarting under each clause and subparagraph.
    numbers = '一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 二十一 二十二 二十三 二十四'.split()
    levels = {'条': ('Article', '条'), '款': ('Clause', '項'), '项': ('Subparagraph', '号'), '点': ('Point', '点')}
    order = '条款项项款条款款条款款条款款项点点点点点点项点点点点款款条款款款款款条款款条款条款款款款款款'
    counts = dict.fromkeys(levels, 0)
    for i, level in enumerate(order, 11):
        if level == '款':
            counts['项'] = 0
        if level == '项':
            counts['点'] = 0
        ordinal = counts[level]
        counts[level] += 1
        name, suffix = levels[level]
        n = numbers[ordinal]
        label = ('I II III IV V VI VII VIII'.split()[ordinal] if level == '条' else str(ordinal + 1) + '. ')
        for lang, actual, prefix in zip(('zh', 'en', 'ja'), corpus['v4-61', i],
                                        ('第' + n + level, name + ' ' + label, '第' + n + suffix)):
            if actual != prefix and (level == '条' or not actual.startswith(prefix)):
                problems.append((f'v4-61/{i}/{lang}', prefix))
    assert len(order) == 46 and counts['条'] == 8 and counts['款'] == 24

    # Speaker labels for the two interviews.
    for name, count, forms in [('v4-13', 19, ('Strong','ストロング')), ('v4-15', 6, ('Steele','スティール'))]:
        for i in range(count):
            z, english, japanese = corpus[name, i]
            role = '问' if '问：' in z[:8] else '答' if '答：' in z[:8] else ''
            if role:
                a, b = forms if role == '问' else ('Mao', '毛沢東')
                if not english.startswith(a+'　') or not japanese.startswith(b+'　'):
                    problems.append((name, f'Interview, speaker at {i}'))
    # Two works quote exactly the same sentence. Keep the translations in sync.
    for col, ending in [(1, ' That is our task.'), (2, 'これがわれわれの任務である。')]:
        line = corpus['v3-06', 7][col]
        if not line.endswith(ending) or line[:-len(ending)] not in corpus['v3-18', 35][col]:
            problems.append(('v3-18/35', 'three aims of rectification differ from v3-06'))
    for col, fragment in [(1, r'What finally distinguishes.*?actually does so\.'),
                          (2, r'知識人が革命的か.*?かどうかである')]:
        quote = re.search(fragment, corpus['v2-13', 3][col])
        if not quote or quote[0] not in corpus['v2-14', 4][col]:
            problems.append(('v2-14/4', 'May Fourth cross-quotation'))
    for name, i, *patterns in samples:
        for lang, text, pattern in zip(('zh', 'en', 'ja'), corpus[name, i], patterns):
            if not re.search(pattern, text, re.I | re.S):
                problems.append((f'{name}/{i}/{lang}', pattern))
    if problems:
        for key, description in problems[:40]:
            print(key, description)
        raise SystemExit(f'{len(problems)} passages or patterns need review')
    print(f'Translations: {len(corpus)} pairs, {checked} term matches, {len(samples)} specific passages, '
          f'{pairs[1]} repeated notes in {pairs[0]} groups, 8 articles and 24 clauses checked')


if __name__ == '__main__':
    check()
