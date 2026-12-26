import './Dossier.css'
import {PenLine,Eye,Check,Minus,Plus} from 'lucide-react'
import {useInk,atText} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {countBits,type Line} from './format'
import {color} from '../../src/epochs'
export function Underlines({b}:{b:Part<'underlines'>}){
 const {article,lang,t}=useInk(),[side]=useDial(0),[line]=useDial(1),[view,flip]=useDial(2)
 const [num,person,note]=b.sides[side]
 const [index,tag,exact,gloss]=b.lines[line]
 const words=t(exact)
 const passage=atText([article.id,index],lang)
 const pos=passage.indexOf(words)
 const left=passage.slice(0,pos)
 const right=passage.slice(pos+words.length)
 const front=left.slice(-100).replace(lang==='en'&&left.length>100?/^\S*\s/:/^$/,''),after=right.slice(0,130).replace(lang==='en'&&right.length>130?/\s\S*$/:/^$/,'')
 const voice=atText([article.id,num],lang)
 return <>
  <div className="study-plate interline" data-case={b.kind}>
   <header>{t(b.heading)}<span>§ {index+1}</span></header>
   <Pick group={1} label={b.heading} options={b.lines.map(r=>r[1])}/>
   <blockquote key={line}>{left.length>front.length&&'…'}{front}<mark>{words}</mark>{after}{right.length>after.length&&'…'}</blockquote>
   <div className="dispatch-strip"><b><PenLine size={16}/> {t(tag)}　</b>{t(gloss)}</div>
   <button className="case-primary" aria-expanded={!!view} data-reveal="2" onClick={()=>flip(1-view)}>{view?<Minus/>:<Eye/>}{t(view?'收起前后文|Fold context|前後を閉じる':b.context)}</button>
   {!!view&&<>
    {b.sides.length>1&&<Pick group={0} options={b.sides.map(s=>s[1])} label={b.context}/>}
    <small>§ {num+1}　{t(person)}</small>
    <blockquote>{voice}</blockquote>
   </>}
  </div>
  {!!view&&<Notice>{t(note)}</Notice>}
 </>
}
export function TownList({b}:{b:Part<'townList'>}){
 const {t}=useInk(),[area]=useDial(0),[test,pull]=useDial(1),[mask,mark]=useDial(2)
 const stations:Line[][]=[
  ['德州|Dezhou|徳州','泰安|Tai’an|泰安','枣庄|Zaozhuang|棗荘'],
  ['兰封|Lanfeng|蘭封','砀山|Dangshan|碭山','杨集|Yangji|楊集'],
  ['洪洞|Hongtong|洪洞','霍县|Huo County|霍県','灵石|Lingshi|霊石']]
 const reports:Line[]=[
  '注五记山东部队在胶济、津浦两线占领十余座城镇。这里只取三例。|Note 5 lists more than ten towns taken by Shandong forces along the Jiaoji and Jinpu lines. Three are shown.|注五は山東の部隊が膠済線、津浦線で十余の町を占めたと記す。うち三例。',
  '注六记八月十日至二十一日陇海路开封至徐州一带的战事。这里只取三例。|Note 6 records fighting between Kaifeng and Xuzhou on the Longhai line, 10–21 August. Three examples.|注六が記すのは八月十日から二十一日までの隴海線開封・徐州間の戦い。うち三例。',
  '注七列同蒲路临汾到灵石间的战事，写到九月一日。这里只取三例。|Note 7 covers fighting on the Tongpu line between Linfen and Lingshi through 1 September. Three examples.|注七は同蒲線の臨汾から霊石にかけて、九月一日までの戦いを記す。うち三例。']
 return <>
  <div className="study-plate name-ledger" data-case={b.kind}>
   <header>{t('一九四六年 · 地名摘录|1946 · Place index|一九四六年・地名抄')}<span>{countBits(mask)} / 3</span></header>
   <Pick group={0} options={['六月 · 山东|June · Shandong|六月・山東','八月 · 陇海|August · Longhai|八月・隴海','同蒲 · 至九月|Tongpu · to Sep|同蒲・九月まで']} label="编注|Notes|注" onChange={()=>mark(0)}/>
   <small>{t(reports[area])}</small>
   {stations[area].map((name,i)=><button key={i} data-toggle={i} className="ticket" aria-pressed={!!(mask&1<<i)} onClick={()=>mark(mask^1<<i)}>{mask&1<<i?<Check/>:<Plus/>}{t(name)}</button>)}
   <button className="case-primary" data-reveal="1" aria-expanded={!!test} onClick={()=>pull(1-test)}>{test?<Minus/>:<Eye/>}{t(test?'收起第二栏|Fold the column|第二欄を閉じる':'另开一栏 · 部队损失|Add a column for losses|部隊の損失欄を作る')}</button>
   {!!test&&<div className="loss-record"><b>{t('已抄的地名|Towns copied|転記した地名')}</b><b>{t('逐城损失|Losses by town|町別の損失')}</b>
    {stations[area].map((s,q)=>mask&1<<q?<div key={q}><span>{t(s)}</span><strong>—</strong></div>:null)}
   </div>}
  </div>
  <Notice>{t(!test?'这些是编注中列出的地名。每抄一处，簿上多一格。|Each place copied from the notes fills a line.|注から地名を一つ写すたびに一欄が埋まる。':!mask?'选取一处地名，再看两栏相差在哪里。|Copy a town to compare the columns.|町を一つ写し、両欄の違いを見る。':'横线是这一条注没有逐城开列的损失，不能读作零。正文评量战果看对方有生力量的损失，照抄地名还填不出这一栏。|The dash means this note gives no loss figure for that town. It does not mean zero. Mao’s measure turns on losses to the opposing force, which town names cannot supply.|横線は注に町別の損失がない印で、ゼロではない。本文は相手の戦力の損失を基準にする。地名だけでは埋まらない。')}</Notice>
 </>
}
export function Claims({b}:{b:Part<'claims'>}){
 const {t}=useInk(),[group,change]=useDial(0),[mask,mark]=useDial(1)
 const received:Line[]=['少地户来信 · 仍缺地|Short of land · Still too little|土地の少ない家・まだ足りない','中农来信 · 田被多划|Middle peasant · Over-assessed|中農・土地を余計に取り上げられた','乡里来信 · 还没有分|Village · No allotments|村・まだ分配がない']
 const ready=!!(mask&1<<group)
 return <>
  <div className="study-plate thirds-claim" data-case={b.kind}>
   <header>{t('文中约数 · 地方|Places · rough shares|地域の概数')}<span>1947</span></header>
   <div className="place-thirds">{[0,1,2].map(i=><button key={i} data-dial="0" data-to={i} aria-pressed={i===group} onClick={()=>change(i)}>{i+1}<span>{t(i===2?'待办|Pending|未実施':'办过|Done|実施済み')}</span>{!!(mask&1<<i)&&<PenLine/>}</button>)}</div>
   <small>{t('每格拿来代表约三分之一的地方，文中没说按亩数或人口来分。三封来信都是设例。|Each block stands for about a third of the localities. Neither acreage nor population is specified. The letters are invented for the exercise.|一枠は地域のおよそ三分の一。面積や人口を基準とは書かれていない。手紙は三通とも設例。')}</small>
   <button className="case-primary" aria-pressed={ready} data-toggle={group} onClick={()=>mark(mask^1<<group)}>{ready?<Minus/>:<Eye/>}{t(ready?'收回此信|Put letter back|手紙を戻す':'拆看这里的来信|Read this letter|この地域の手紙を読む')}</button>
   {ready&&<div className="dispatch-strip">{t(received[group])}</div>}
  </div>
  <Notice><b>{t('已经办过的地方|Already covered|実施済みの地域')}　≈ 2 / 3</b>
  {ready?t(group===0?'回到分地簿查有无漏户。文中说办过而未办彻底的地方须填平补齐。|Check for omitted households. The directive seeks to make good shortfalls even where distribution has taken place.|分配簿に漏れた戸がないか確認する。実施済みでも不足を補うよう求めている。':group===1?'先查是否伤了中农利益。照文件，若有侵犯，要赔偿道歉。|Check whether a middle peasant’s interests were harmed. If so the text calls for compensation and an apology.|中農の利益が損なわれたか調べ、侵害があれば弁償して謝罪する。':'这里分地还待办。前两格即使有意见，也不能把办过的地方统统改作没有办。|Distribution is pending here. Complaints from the first two blocks would not turn all previous work into non-performance.|ここでは分配がまだだ。ほかに苦情があっても、実施済みを全て未実施には戻せない。'):t('地方的比例已填，满意的农户有几成，表上还没有这项数字。|We have a share of localities. The share of satisfied households is unknown.|地域の割合は出た。納得した農家の割合は分からない。')}</Notice>
 </>
}
export function County({b}:{b:Part<'county'>}){
 const {t}=useInk(),[date]=useDial(0),[scale]=useDial(1)
 const site=t(date?'国民党军|Kuomintang army|国民党軍':'中共中央所在地|CCP headquarters|中共中央所在地')
 const notes:Line[][]=[
  ['指示说即使延安被占。十一月的“即使”二字，要留到第二年再核。|The directive says even if Yan’an falls. In November this was still a contingency.|十一月の指示は「たとえ」延安が占領されても、という仮定だ。','城是边区内的一处。指示还没有写到机关下一步的去向。|The city is one place within the region. The directive gives no later location for the headquarters.|市は辺区の一地点。移転後の機関の所在はまだ書かれていない。'],
  ['据篇末说明，三月十九日国民党军占领延安。|The editorial note dates the Kuomintang occupation of Yan’an to 19 March.|文末の解説によれば三月十九日、国民党軍が延安を占領した。','篇末说明记载，撤出城的中共中央和解放军总部仍在边区。|According to the note, the CCP Central Committee and PLA headquarters left the city but remained in the border region.|解説では中共中央と解放軍総部は市を離れ、なお辺区内にいた。'],
  ['四月的通知在陕北靖边县青阳岔写成，篇末说明交代了地点。|The note locates the April notice at Qingyangcha, Jingbian County, northern Shaanxi.|四月の通知は陝北靖辺県青陽岔で執筆されたと解説にある。','通知要求中央和解放军总部继续留在边区，三项决定上月已作。撤出延安和留在边区，可以同时办到。|The April notice says the Central Committee and PLA headquarters must stay in the region, a decision taken the previous month. Leaving the city and staying in the region are compatible.|通知は中央と解放軍総部が辺区にとどまるよう求める。前月の決定だ。延安を離れても辺区にはいられる。']]
 return <>
  <div className="study-plate county-print" data-case={b.kind}>
   <header>{t('两份文件 · 范围示意|Two documents · Schematic|二つの文書・範囲の模式図')}<span>{date?1947:1946}</span></header>
   <Pick group={0} options={['11 · 18|18 Nov|11月18日','3 · 19|19 Mar|3月19日','4 · 9|9 Apr|4月9日']} label="日期|Date|日付"/>
   <Pick group={1} options={['城内|City|市内','边区|Region|辺区']} label="范围|Scope|範囲"/>
   <div className="in-border" data-out={!!scale}>
    {!!scale&&<b>{t('陕甘宁边区|Shaanxi-Gansu-Ningxia|陝甘寧辺区')}</b>}
    <div className="city" style={{backgroundColor:date?color.nanjing:color.cpc}}>
     {t('延安城|Yan’an city|延安市街')}<div>{site}</div>
    </div>
    {!!scale&&date>0&&<div className="outside">{t('中共中央 · 解放军总部|CCP Central Committee · PLA HQ|中共中央・解放軍総部')}</div>}
   </div>
   <small>{t('框只表示包含关系，不划军队控制线。|Boxes show containment, not lines of military control.|枠は位置の包含関係だけを表し、支配線を示さない。')}</small>
  </div>
  <Notice>{t(notes[date][scale])}</Notice>
 </>
}
