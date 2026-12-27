import type {Line} from './period/format'

// An editorial route through each work. Numbers group entries by volume and
// article, independently of the current UI language or the text of the title.
function shelf(id:string,title:Line,lead:Line,start:number,ids:number[],opening?:string){
 const key=(n:number)=>'v'+String(n)[0]+'-'+String(n).slice(1)
 return {id,title,lead,start:key(start),works:ids.map(key),opening}
}
export const themes=[
 shelf('land','农家的账|Farm households|農家の帳簿',
  '两户人家，都租别人的田种。单看租约，分不出两家。一页页翻开工簿，再看各家这一年的进项。|Both households farm rented land. The leases tell you little about the difference between them. Open the labour records and see where each family’s income came from that year.|二軒とも借りた田を耕している。小作契約だけでは違いは分からない。働き手の記録をめくり、その年の収入が何から得られたかを見る。',
  109,[102,109,207,237,301,312,315,317,408,417,428,429,430,434,435,436,438,439]),
 shelf('work','工钱与买卖|Wages and trade|賃金と商い',
  '物价越涨，教员的薪水越不经花。学生罢课喊反饥饿。翻到五月的两道消息，看一纸禁令发出后，南京和天津发生了什么。|As prices rose, teachers’ salaries bought less. Students walked out against hunger. Read what happened in Nanjing and Tianjin two days after the government banned protests.|物価が上がり、教員の給料で買えるものが減っていく。学生は飢えに抗議して授業をボイコットした。禁止令が出た二日後、南京と天津で何が起きたか。',
  420,[101,108,110,111,230,309,322,409,420,422,424,426,431,437,454,458,462]),
 shelf('front','前线与后方|Front and rear|前線と銃後',
  '井冈山的路封住了。山下的盐布挑不上来，山上的木材、茶油又运不出去。顺着这两头的买卖，查一查村里缺什么。|A blockade cuts the mountain roads at Jinggangshan. Villagers need salt and cloth from below. Timber and tea-seed oil have to go the other way. Trace the trade in both directions.|井岡山の道が封鎖された。麓から塩や布が届かず、山の木材や茶油も運び出せない。山村の暮らしを支える品の行き来を追う。',
  104,[103,104,105,106,113,206,208,209,212,221,235,314,319,323,327,401,407,410,412,414,416,418,419,421,423,427,433,440,443,445,446,447]),
 shelf('japan','中国与日本|China and Japan|中国と日本',
  '先到东京看中国留学生办报。再看侵华战争中，两国民众、军队和政府各在做什么。|Start in Tokyo with Chinese students publishing journals. Follow civilians, armies and governments in both countries through Japan’s invasion of China.|東京で雑誌を出した中国人留学生から読み始める。日本の中国侵略のなかで両国の人々、軍隊、政府がそれぞれどう動いたかをたどる。',
  223,[112,115,116,201,202,204,205,210,215,223,231,236,303,331,402,403,452,453],'print'),
 shelf('peace','合作与和谈|Alliances and talks|協力と和平交渉',
  '一月十四日，中共提出和谈的八条条件。过了五天，南京行政院提出先无条件停战。家书上问的归期，眼下还答不得。|On 14 January the Communists set out eight terms for talks. Five days later the Executive Yuan in Nanjing called for an unconditional ceasefire first. Your family wants to know when you can come home.|一月十四日に中国共産党が和平交渉の八条件を示した。五日後、南京の行政院はまず無条件停戦をと求めた。家から帰る日を聞かれても、まだ返事が書けない。',
  450,[114,211,216,218,227,228,229,234,238,239,240,316,320,328,405,406,448,449,450,451,455,456,457,460,461]),
 shelf('power','代表与政权|Who governs?|代表と政権',
  '北平开筹备会。你抄两份名单，一份记打算请来议事的代表，一份记讲话里说的朋友。两张纸能不能合成一张，抄过便晓得了。|The preparatory committee meets in Beiping. Make two lists. Who is proposed for the conference? Who is called a friend in the speech? Put the lists side by side.|北平の準備会で二枚の名簿をつくる。一枚には会議に招く予定の代表、もう一枚には演説で友と呼ばれた人々を書き出して、二枚を比べる。',
  464,[226,232,233,305,324,325,432,442,464,465]),
 shelf('learn','调查与开会|Inquiry and debate|調査と会議',
  '看见农民不肯送孩子进新学堂，就说他们不喜欢读书。再去看一回私塾，翻一翻课本，问问夜学是谁办的。|When parents refused to send their children to the new school, a student thought villagers disliked schooling. Check the old school, the new primer and the night classes before you decide.|新しい学校に子供をやらないのを見て、ある学生は農民が勉強を嫌うと思った。私塾を訪ね、教科書をめくり、夜学を開いたのは誰かを確かめる。',
  107,[107,117,118,203,302,306,313,318,425,441,459]),
 shelf('press','学校与报馆|Schools and the press|学校と新聞社',
  '台上说米价落了。台下有买米的人，也有卖谷的人。挨着他们坐一坐，听完再改那出戏。|The price of rice has fallen, says an actor. Some listeners buy rice. Others sell grain. Sit with them before you rewrite the scene.|舞台で米の値が下がったというせりふが聞こえる。客席には米を買う人も売る人もいる。その隣で話を聞いてから、台本を書き直す。',
  308,[213,214,220,222,307,308,321,326,404,467]),
 shelf('world','中国与世界|China and the world|中国と世界',
  '一九四九年八月，学校开座谈会，讨论美国发表的中国白皮书。替同学编一页材料，把艾奇逊信里的话同毛泽东的评论分开。|August 1949. Your school is discussing the US White Paper on China. Prepare one page for your classmates. Separate Acheson’s words in his letter from Mao’s comments on it.|一九四九年八月、学校で米国の『中国白書』をめぐる座談会が開かれる。アチソンの書簡と毛沢東の論評を区別し、同級生に配る資料を一枚にまとめる。',
  468,[217,219,224,225,304,310,311,329,330,411,413,415,444,463,466,468,469,470]),
]
export const topicOf=Object.fromEntries(themes.flatMap(s=>s.works.map(id=>[id,s.id]))) as Record<string,string>
