import './YearBook.css'
import {useInk} from '../model'
import {Pick,useDial,Notice,type Part} from './Dials'
import {type Line} from './format'
export function Mouths({b}:{b:Part<'mouths'>}){
 const {t,lang}=useInk(),[share]=useDial(2)
 const fraction=[0,25,50][share]
 const f=(x:number)=>x.toLocaleString(lang==='zh'?'zh-CN':lang)
 const own=400000*fraction/100
 return <>
  <div className="study-plate new-year-ledger" data-case={b.kind}>
    <header>{t('东北、热河 · 脱产人数|Northeast and Rehe · Personnel|東北と熱河　生産を離れる人')}</header>
    <div className="dispatch-strip">{t('来了十余万，又扩大二十余万，加上党政人员，文中估计一年内脱产者将达四十万以上。|Over 100,000 arrived and over 200,000 more were recruited. Counting Party and government personnel, the directive anticipated at least 400,000 people outside regular production within a year.|十万余りが到着し、さらに二十万余りを増員。党・政府職員を含め一年以内に生産を離れる人は四十万以上になると見込んだ。')}</div>
    <b>{t('只按四十万人算 · 假定平均自给比例|Assume 400,000 people · Share of food they produce|四十万人で仮に計算　食糧の平均自給率')}</b>
    <Pick group={2} label="自给|Self-supply|自給" options={['0%|0%|0%','25%|25%|25%','50%|50%|50%']}/>
    <div className="own-grain" aria-hidden="true"><i style={{width:fraction+'%'}}/></div>
    <div className="two-shares">
      <span>{t('自给|Own production|自給')}　{f(own)} {t('人份|rations|人分')}</span>
      <span>{t('另筹|Still needed|別途調達')}　{f(400000-own)} {t('人份|rations|人分')}</span>
    </div>
  </div>
  <Notice>{t(fraction===0?
    '机关部队一点不种，四十万人的粮都得另筹。原文担心负担太重，影响当地人的生活和支持。|If offices and units produce nothing, all the food must come from elsewhere. Mao feared the burden on local people would cost the Party their support.|部隊と機関が全く作らなければ四十万人分すべてを別に調達することになる。負担が重くなると地域の支持を失いかねないと毛は心配した。':
    '余数是还要筹办的口粮，未必全由当地百姓缴纳。文件让机关部队抽空生产，又把担负重大作战任务的野战兵团除外。比例为设例。|The remainder need not all come from local households. The directive called on offices and troops to produce what they could, exempting field forces on major combat assignments. The percentages are illustrative.|残りをすべて地元の人が負うとは限らない。指示は部隊や機関に合間の生産を求め、大きな作戦を担う野戦部隊を除外した。割合は仮の例である。')}</Notice>
 </>
}
export function Loom({b}:{b:Part<'loom'>}){
 const {t}=useInk(),[source]=useDial(2)
 const winter:Line[]=[
  '赶集买现布。家里省下纺纱、织布的工夫。|A trip to market saves the family hours of spinning and weaving.|町の市で布を買えば、家で糸を紡ぎ、機を織る手間が省ける。',
  '城里买纱，村里上机。棉花不必自己种，家里得留人织布。|Buy yarn in town. There is no need to grow cotton, but someone at home must work the loom.|町で糸を買う。綿は作らずにすむが、家には機を織る人が要る。',
  '留地种棉，还要有人纺，有人织。这些地和工夫，原来也可以用在粮食上。|Set aside land for cotton and time for spinning and weaving. Both land and labour could have gone into food crops.|畑を綿作に回し、糸紡ぎと機織りに人をあてる。その畑も人手も、もとは食糧作りに使えた。'
 ]
 const summer:Line[]=[
  '家里钱还在，进城的路却断了。到了换季，拿什么给孩子裁衣？|The family still has the money. With the road closed, it has no cloth to make the children’s clothes for the next season.|お金は手元にある。けれども町へ通えず、衣替えの時期に子どもの服を縫う布が手に入らない。',
  '织机留在家里。原有的纱一用完，织布的人就得停工。|The loom is still in the house. Once the last of the yarn runs out, the weaver has to stop.|機は家にある。手持ちの糸を使い切れば、織り手も手を止めるしかない。',
  '进城一趟可以免了。眼下要锄粮田，也要管棉田，一家人得把工夫分开用。|The trip to town can wait. The family must now divide its time between tending the cotton and hoeing the grain fields.|町へは行かずにすむ。今度は穀物畑の草取りと綿畑の手入れに、家族の手をどう分けるかが問題になる。'
 ]
 return <>
  <div className="study-plate cloth-book" data-case={b.kind}>
   <header>{t('一家人的布从哪里来|Cloth for one household|一家の布をどう調達するか')}<span>1946</span></header>
   <Pick group={2} options={['买现布|Buy cloth|布を買う','买纱织布|Buy yarn|糸を買う','种棉纺织|Grow cotton|綿を作る']} label="购布与家里的农活|Buying cloth and tending the fields|布の調達と農作業"/>
   <div className="cloth-entries" aria-live="polite">
    <div><b>{t('一月 · 停战的消息到了|January · News of the truce|一月　停戦の知らせ')}</b><span>{t(winter[source])}</span></div>
    <div><b>{t('七月 · 假如城里去不得了|July · Suppose the road to town closes|七月　町へ通えなくなったら')}</b><span>{t(summer[source])}</span></div>
   </div>
  </div>
  <Notice><b>{t('七月二十日的指示|The directive of 20 July|七月二十日の指示')}</b>
   {t('第三条要事先告诉群众，有些城市得暂时放弃。到第五条，种棉纺织和生产粮食都要抓紧，末了还有一句，百姓的负担得比从前轻。|Point 3 asks cadres to warn people that some cities may have to be given up for a time. Point 5 calls for local supplies of both cloth and grain and insists that families should shoulder a lighter burden than before.|第三項は、一部の都市を一時手放すことになると前もって住民に伝えるよう求めた。第五項は綿作、糸紡ぎ、機織りに加えて食糧も自給し、しかも住民の負担を以前より軽くせよという。')}
  </Notice>
 </>
}
