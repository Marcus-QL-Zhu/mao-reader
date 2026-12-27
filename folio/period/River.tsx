import './River.css'
import {useId} from 'react'
import {ChevronDown,Minus,Plus,Landmark,Mic2,Users,Vote} from 'lucide-react'
import {useInk} from '../model'
import {palette} from '../../src/epochs'
import {Notice,Pick,useDial,type Part} from './Dials'
import type {Line} from './format'

// A reach diagram. The labels represent named places and possible destinations,
// not surveyed positions, paths, distances, ranges or boundaries of control.
export function RiverLog({b}:{b:Part<'riverLog'>}){
 const {t}=useInk(),[late]=useDial(0),[view]=useDial(1),[full,reveal]=useDial(2)
 const texture=useId()
 return <>
  <div className="study-plate river-reading" data-case={b.kind}>
   <header>{t('长江下游 · 江段示意|Lower Yangtze · schematic|長江下流・見取図')}<span>1949</span></header>
   <Pick group={0} label="时间|Time|時点" options={['截至四月底|End of April|四月末まで','加读七月后记|Add July note|七月の後日談も読む']}/>
   <svg className="river-sheet" viewBox="0 0 340 203" aria-hidden="true">
    <defs><pattern id={texture} width="11" height="7" patternUnits="userSpaceOnUse"><path d="M0 3h5m1 3h3" stroke="#285f78" strokeOpacity=".35"/></pattern></defs>
    <rect width="340" height="203" fill="#efdfb8"/>
    <path d="M340 45 Q314 63 309 105 T293 137 Q326 145 309 203 H340Z" fill="#b1c9c8"/>
    <path d="M-10 129 C52 120 24 49 137 61 S175 133 318 121" stroke="#9ebfc2" strokeWidth="29" fill="none"/>
    <path d="M-10 129 C52 120 24 49 137 61 S175 133 318 121" stroke={'url(#'+texture+')'} strokeWidth="25" fill="none"/>
    <path d="M255 205 Q283 184 279 158 T287 126" stroke="#9ebfc2" strokeWidth="10" fill="none"/>
    <g fill="#211f17" fontSize="17" fontWeight="700">
     <circle cx="50" cy="100" r="4"/><text x="16" y="124">{t('南京|Nanjing|南京')}</text>
     <circle cx="135" cy="80" r="4"/><text x="104" y="103">{t('镇江|Zhenjiang|鎮江')}</text>
     <circle cx="269" cy="168" r="4"/><text x="256" y="178" textAnchor="end">{t('上海|Shanghai|上海')}</text>
     <text x="324" y="97" textAnchor="end" fill="#123b56">{t('入海口|Estuary|河口')}</text>
     <text x="13" y="24" fontSize="14">↑ N</text>
    </g>
    <path d="M184 121q20 12 35 12l-9 -7m9 7-10 6" fill="none" stroke="#3e697e" strokeWidth="2.4"/>
    <g transform={'translate('+(late?'309 125':'135 58')+')'}>
     <path d="M-30 1L29 1 22 9H-22L-30 1M-16 1V-8H-5V-15H0V-9H12V1Z" stroke="#fbefc8" strokeWidth="1.5" fill={palette.foreign.shades[0]}/>
     <path stroke={palette.foreign.shades[0]} strokeWidth="2" d="M3 -7V-20l9 5H3"/>
    </g>
    <text x="173" y="24" textAnchor="middle" fill="#173454" fontSize="16" fontWeight="700">
      {late?t('七月三十日夜 · 下驶|30 July, night · downriver|七月三十日夜・下航'):t('四月 · 舰停镇江附近|April · held near Zhenjiang|四月・鎮江付近に停泊')}
    </text>
   </svg>
   <small>{t('蓝色舰影 · 英舰紫石英号。箭头示水流。图只记江段，不记航迹。|Blue silhouette · HMS Amethyst. The arrow shows the current. Locations are approximate. No track is plotted.|青い艦影は英艦アメジスト。矢印は流れの向き。川の区間を示し、航跡は描かない。')}</small>
   <Pick group={1} label="文书|Record|文書" options={['舰只去向|Ship’s movements|艦の動静','通行之争|Disputed passage|航行をめぐる争い']}/>
   <div className="dispatch-strip">
    {t(view?(!late?'谁准许通行　冲突过后，四月二十六日，艾德礼在下院说，英舰在长江航行取得了国民政府的同意。四月三十日，解放军发言人说长江是中国内河，英国军舰无权开入。|Permission to sail · After the clash, on 26 April, Attlee told the Commons that British naval movements on the Yangtze had the National Government’s consent. On 30 April the PLA spokesman said Britain had no right to send warships into China’s inland river.|航行の許可をめぐって　衝突後の四月二十六日、アトリーは下院で、英艦の長江航行には国民党政府の同意があったと述べた。三十日、解放軍報道官は長江は中国の内河で、英国に軍艦を入れる権利はないと述べた。':'编注记有放行交涉，又说离开时交涉还在进行。船已出江，和双方议定放行，是两件事。|The editors describe negotiations for safe passage as still in progress when the ship left. Departure in itself does not show that permission was agreed.|編注では、軍艦が出たときも解放軍との交渉は続いていた。脱出したことから双方の合意は読み取れない。')
     :(!late?'注一记四月二十、二十一日双方冲突。紫石英号受伤，停在镇江附近。其余三艘英舰退出。|Note 1 dates the clashes to 20–21 April. The damaged Amethyst remained near Zhenjiang. The other three British ships withdrew.|注一によると四月二十、二十一日に衝突した。損傷したアメジストは鎮江付近にとどまり、ほかの英艦三隻は引き返した。':'注一续记七月三十日夜，紫石英号趁客轮下驶，靠近并行，驶出长江。四月的声明写不到这里。|Note 1 goes on to say that on the night of 30 July Amethyst went downstream alongside a passenger steamer and escaped from the Yangtze. The April statement ends long before that.|注一は七月三十日夜、アメジストが下りの客船に寄せて並走し、長江を脱出したと続ける。四月の声明にはまだ書けない。'))}
   </div>
   <button className="case-primary" data-reveal="2" aria-expanded={!!full} onClick={()=>reveal(1-full)}>
    {full?<Minus/>:<ChevronDown/>}{t(full?'收起旁证|Close comparison|参照を閉じる':view?'再查受伤后的交涉|Check the talks after the clash|損傷後の交渉を照合':'核对四艘舰名|Identify the ships|四隻の艦名を照合')}
   </button>
  </div>
  {!!full&&<Notice>{t(view?'受伤后的交涉　艾德礼还说，解放军肯让紫石英号去南京，条件是协助渡江。三十日的声明正面否认曾经准它去南京，并说不希望外国武装力量帮助渡江。|After the ship was hit · Attlee also said the PLA would let Amethyst proceed to Nanjing provided she helped it cross the river. The statement of the 30th expressly denies granting such permission and says the PLA wanted no foreign military help with the crossing.|損傷後　アトリーはさらに、渡江を助けることを条件に解放軍がアメジストの南京行きを認める意向だったと述べた。三十日の声明は許可したことを明確に否定し、外国軍による渡江の援助も望んでいないと述べた。':'注一只点了紫石英号的名字。据英国议会四月二十六日记录，其余三艘为伴侣号、伦敦号、黑天鹅号。两边对冲突责任的说法有出入，各按出处读。|Note 1 names only Amethyst. The Commons record of 26 April also identifies Consort, London and Black Swan. The accounts differ on responsibility for the clash.|注一で名が出るのはアメジストだけ。四月二十六日の英下院議事録にはコンソート、ロンドン、ブラック・スワンも出てくる。衝突の責任について双方の見方は異なる。')}</Notice>}
 </>
}

const permissions:[Line,Line,Line,typeof Vote][]=[
 ['发言|Speech|発言','人民有发言权。|The people have a voice.|人民に発言権がある。','作者明说要剥夺反动派的发言权。|The author expressly calls for depriving reactionaries of a voice.|反動派の発言権を奪うと明記する。',Mic2],
 ['集会结社|Assembly and association|集会・結社','列在人民内部享有的自由里。|Named among the freedoms within the people.|人民内部に認める自由として挙げる。','此处把这些自由列在人民一边，对另一边说的是取缔和制裁。|The text grants these freedoms within the people and speaks of suppression and sanctions on the other side.|人民内部にこの自由を認め、他方については取り締まりと制裁を述べる。',Users],
 ['选举|Voting|選挙','人民选举自己的政府。|The people elect their own government.|人民は自らの政府を選ぶ。','文章明说反动派没有选举权。|The article explicitly withholds the vote from reactionaries.|反動派には選挙権を与えないと明記する。',Vote]
]
export function Rights({b}:{b:Part<'rights'>}){
 const {t}=useInk(),[group]=useDial(0),[kind]=useDial(1),[opened,open]=useDial(2)
 const [name,may,denied,Icon]=permissions[kind]
 return <>
  <div className="study-plate rights-book" data-case={b.kind}>
   <header>{t('在中国，在现阶段|In China, at this stage|中国の現段階で')}<span>1949.6.30</span></header>
   <small>{t('两栏照一九四九年六月这篇文章的政治主张排。要断定某地某人后来实际能否投票，还须看当时当地的选举办法和记录。|These columns reconstruct the argument of June 1949. Establishing who actually voted in a particular place later would require local rules and records.|二つの欄は一九四九年六月の文章の政治的主張による。後にその土地で誰が実際に投票できたかは現地の選挙規則と記録が要る。')}</small>
   <Pick group={0} options={['民族资产阶级|National bourgeoisie|民族ブルジョア階級','官僚资产阶级|Bureaucrat bourgeoisie|官僚ブルジョア階級']} label="两种资产阶级|Two classifications|二つの区分"/>
   <div className="rights-party" data-in={!group}>
    <Landmark/><b>{t(group?'划在专政的对象一边|Under dictatorship|専政の対象':'列在人民一边|Among the people|人民に含まれる')}</b>
    {t(group?'作者说这是垄断资产阶级。同列的有地主阶级，以及作者所说代表这些阶级的国民党反动派和帮凶。|Mao calls this group the “monopoly bourgeoisie”. He would also deny rights to landlords, the Nationalists he accuses of representing both groups, and their accomplices.|筆者は独占ブルジョア階級を指すと述べる。地主階級、これらの階級を代表するとされる国民党反動派とその手先もこの側に入る。':'作者以当时近代工业薄弱为由，主张同这部分工商业者合作。列在人民一边的还有工人、农民和城市小资产阶级。|With modern industry still weak, Mao argues for working with this section of business owners. Also included are workers, peasants and the urban petty bourgeoisie.|近代工業が弱い当時、この層の企業家との協力が必要だとする。労働者、農民、都市小ブルジョア階級も人民に含む。')}
   </div>
   <Pick group={1} options={permissions.map(p=>p[0])} label="权利|Right|権利"/>
   <div className="dispatch-strip"><Icon size={17}/> <b>{t(name)}　</b>{t(group?denied:may)}</div>
   <button className="case-primary" data-reveal="2" aria-expanded={!!opened} onClick={()=>open(1-opened)}>{opened?<Minus/>:<Plus/>}{t(opened?'收回另一栏|Hide counterpart|もう一欄を隠す':'并看另一栏|See the other side|他方も並べる')}</button>
  </div>
  {!!opened&&<Notice><b>{t(group?'民族资产阶级|National bourgeoisie|民族ブルジョア階級':'官僚资产阶级|Bureaucrat bourgeoisie|官僚ブルジョア階級')}　</b>{t(group?may:denied)}

  </Notice>}
 </>
}
