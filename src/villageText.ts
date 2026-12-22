import {L} from './edition'
import type {Stop,State} from './life'
import type {Text} from './book'
const say=(who:string,morning:string,after:string)=>({who:L(who),morning:L(morning),after:L(after)})
export const voices:Record<Stop,{who:Text;morning:Text;after:Text}>={
 yard:say('隔壁的秀嫂|Xiu, your neighbour|隣の秀さん','我家还差两份。订米的九份里可没有我的名字。你先顾自己，下午我再来问。|My family needs two more units. We have no share of those nine on order. See to your own first. I will ask again this afternoon.|うちは二つ足りない。予約の九つに私の分はないの。まず自分の家のことをして。午後にまた来るよ。','你家的缸满了吗？要是有两份多的，能不能匀给我？|Is your bin full yet? If you have two to spare, could you help us?|お宅の米びつは足りた？ もし二つ余ったら、うちに分けてくれない？'),
 stall:say('买米的周婶|Aunt Zhou, a buyer|買い手の周さん','我也下田干活，可交了租，家里还得买米。我约了九份里的两份。船一装满，掌柜还会认这张条吗？我想拦船。|I work the fields too. After paying rent I still have to buy rice. Two of those nine orders are mine. Will the shop honour this slip after the boat loads? I want it stopped.|私も田に出るけれど、小作料を払えば米を買わないとね。九つのうち二つは私の予約。船を満載にした後も店はこの紙を認めてくれる？ 止めたいよ。','看看柜台后头还剩多少。今早说好的价，午后就未必作数了。|Look behind the counter. The morning price may not hold this afternoon.|店の奥を見て。朝の値が昼も通るとは限らないよ。'),
 bank:say('管账的吴先生|Mr Wu, the bookkeeper|帳場の呉さん','欠八文，日落来取。你嫌账厚了，就把两张凭据一块儿带来。会看账的人今天在祠堂等消息。|Eight coins at dusk. Think the bill is high? Bring the two slips together. Someone who reads accounts is waiting at the hall.|日暮れに八文だ。多いと思うなら証文を二枚持ってきなさい。帳簿を読める人が祠堂で待っている。','借一笔，就能补今天的窟窿。可这次的借据，明年还在。|A new loan could fill today’s gap. This slip will still be here next season.|借り足せば今日はしのげる。来期も証文は残るけどね。'),
 pier:say('船工阿田|Tian, a boatman|船頭の田さん','那边遭了水，托我们捎十四份。过了午时可不等人。你若帮我装船，我分你五文。没货就没有这份工钱。|The other bank flooded. They asked for fourteen. We leave at noon. I can pay five for loading, but only if we carry rice.|向こうは水にやられた。十四頼まれたんだ。正午には出る。荷積みは五文だが、米を積まなければ出せない。','船期过了。我还得把挑子送到上头，肯搭把手吗？|The sailing time has passed. I still need a hand with loads upriver.|出船の時刻は過ぎた。上手まで荷を運ぶのを手伝ってくれるか。'),
 hall:say('祠堂门口的阿莲|Lian at the hall gate|祠堂の前の蓮さん','从前祭完祖，吃席轮不到我们女人。如今我们也进来问，账上的钱，到底是给大家办粥棚，还是请先生？|After the old ancestral rites we women had no seat at the meal. Now we ask how to use the fund. A kitchen or a teacher?|先祖の祭りの後、女に宴席はなかった。今は私たちも入って話す。金は炊き出しか、先生を雇うか。','祠里的钱从田上来。出钱的人，管钱的人，用钱的人，未必是同一批。|The hall’s funds come from land. Those who pay, those who decide and those who benefit may be different people.|祠堂の金は田から来る。出す人、決める人、受け取る人は別々かもしれない。'),
 union:say('主持议事的何姐|He, chairing the meeting|寄合を進める何さん','照旧，米行先装船。如今大家能在埠头一起守着。周婶要拦，阿田要放。你带着自家的难处来，也听听他们的。|By custom the shop loads first. Together we can now hold the wharf. Zhou wants it stopped. Tian wants it sent. Bring your own case, but hear theirs too.|今まで米屋は先に船に積んだ。今は皆で船着場に立てる。周さんは止めたい、田さんは出したい。あなたの事情と二人の話を聞かせて。','午钟响过了。这时候再去拦，已经改不了装过的船。来这里把三种办法再算一遍吧。|The bell rang. We cannot reload the boat, but we can compare all three proposals.|正午の鐘が鳴った。積荷は変えられないが、三つの案を比べてみよう。'),
 field:say('有自家田的伍叔|Uncle Wu, a smallholder|自作農の伍さん','我不愁吃。担心的是米卖不出去，家里油和盐拿什么买？价低了，我得多卖几袋。|There is enough for us to eat. If nobody buys my rice, what pays for oil and salt? A low price means more bags to sell.|食べる分はある。売れないと油と塩を何で買う？ 安いとそれだけ多く売らなきゃならない。','价钱涨，卖米的人就一定好过？先问他家里还有米可卖没有。|Do higher prices always help a grower? Ask if there is any rice left to sell.|米価が上がれば農家は得をする？ 売る米がまだあるか聞いてみな。'),
 school:say('夜学的刘先生|Teacher Liu|夜学の劉先生','借据上一个“已”字、一个“未”字，就有两样命。先去问问祠堂今年能不能拿出灯油钱。|One word can turn paid into unpaid. Ask the hall to cover the lamp oil this year.|払ったか、まだか。一字違えば暮らしが変わる。まず祠堂に灯油代を頼んでみて。','把手里的条子和账房的簿子对着灯看。这两笔两文，日子一样，押记也一样。|Hold the slip beside the ledger. These two entries for two coins have the same date and the same mark.|証文と帳簿を灯りにかざして。この二文と二文、日付も印も同じだ。')
}
export function reply(place:Stop,s:State){
 if(place==='school'&&s.fund!==2)return s.fund===1?L('钱已经拨去了粥棚。今晚只好把借据带回去。|The kitchen has the funds. Take the slip home tonight.|炊き出しに金を回した。今夜は証文を持ち帰るしかない。'):voices.school.morning
 if(place==='yard'&&s.shared)return L('刚才那两份够我家了。还让不让船走，我还得听听河那边怎么说。|Those two units carried us through. I would like to hear from the other bank too.|さっきの二つでうちは足りた。対岸の話も聞いてみたい。')
 if(place==='bank'&&s.debt===0)return L('今天的账已经两清。|Today’s account is settled.|今日の勘定は済んだ。')
 if(place==='hall'&&s.fund)return s.fund===1?L('粥棚架起来了。夜学今晚没有灯油。|The kitchen is open. No oil for the school lamps tonight.|炊き出しが始まった。今夜の夜学の灯油はない。'):L('请先生的钱给了。午后带凭据去夜学吧。|We paid the teacher. Take the slips to school after noon.|先生を雇った。午後、証文を夜学へ持っていって。')
 if(place==='union'&&s.votes&&s.clock<3)return L('议定了。午时当着众人点货。|It is settled. We count the cargo in public at noon.|決まった。正午に皆の前で荷を数える。')
 return s.clock<3?voices[place].morning:voices[place].after
}
export const policyName=(v:number)=>v===2?L('留足再运|Reserve first|確保して搬出'):v<0?L('拦船|Hold|止める'):L('先装船|Load first|先に積む')
export const labels={
 village:L('赶集这一天|A day at market|市の一日'),
 play:L('进村|Enter|村に入る'),numbers:L('演算规则|Model rules|試算の仕組み'),
 cost:L('两小时|2 hours|2時間'),switch:L('换一家，重过这一天|Try the other household|別の家でやり直す'),
 cover:L('一船米，够谁吃？|Who gets the rice?|船一杯の米は誰のものか'),
 today:L('1927 年初 · 湖南乡村 · 虚构推演|Early 1927 · Rural Hunan · simulation|1927年初め・湖南の村・架空の試算'),
 lunch:L('正午，埠头的钟响了|Noon at the wharf|正午、船着場の鐘が鳴る'),
 buyer:L('本地九份订单|Local orders · 9|村の予約9'),outside:L('外地十四份订单|Other bank · 14|対岸の注文14'),
 family:L('两家人的账|Compare households|二軒の勘定'),diary:L('今日流水|Daybook|帳面'),finish:L('傍晚来收账的人|Settling up at dusk|夕暮れの取り立て'),
 next:L('下一站 · 去修塘|Next · the leaking pond|次へ・漏れるため池'),
 menu:L('去哪儿|Destinations|行き先'),skip:L('略过赶集|Skip market day|市を飛ばす'),
 model:L('账上的粮、钱、工时和议事办法都是假设，供你比较。|Quantities, currency, time and voting rules are invented for comparison.|食糧、金額、時間、議決方法は比較のための仮定。'),
 how:L('怎么走|Controls|操作方法'),price:L('午后单价|Price after noon|午後の単価'),
 town:L('走进村子|Walk the village|村を歩く'),flat:L('平面走访|Flat view|平面表示')
}
