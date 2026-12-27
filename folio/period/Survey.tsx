import './Survey.css'
import {MapPinned,ChevronsRight} from 'lucide-react'
import {useId} from 'react'
import {useInk} from '../model'
import {towns,coords,color,pin,ink,tones,draw,eras,type Tone} from '../../src/epochs'
import physical from '../../src/physical.json'
import {Pick,useDial,Notice,type Part} from './Dials'
import type {Line} from './format'

export function Survey({b}:{b:Part<'survey'>}){
 const {t,inspectMap}=useInk()
 const [i]=useDial(0),[j]=useDial(1)
 const [x,y,span]=b.box
 const k=340/(span*32)
 const [cx,cy]=coords(x,y)
 const [dots,key,context]=b.sheets[i][j]
 const xy=(id:string)=>{
  const [mx,my]=coords(...towns[id].at)
  return [170+(mx-cx)*k,110+(my-cy)*k]
 }
 return <>
  <div className="study-plate town-imprint">
   <header>{t(b.heading)}<span>{i+1} / {b.steps.length}</span></header>
   <Pick group={0} options={b.steps} label={b.heading}/>
   <svg viewBox="0 0 340 220" aria-hidden="true" className="period-imprint" preserveAspectRatio="xMidYMid meet">
    <rect width="340" height="220" fill="#adc8c1"/>
    <g transform={'translate('+(170-cx*k)+' '+(110-cy*k)+') scale('+k+')'}>
     <path d={physical.land} fill="#eaddb6" stroke="#7a9185" strokeWidth={1/k}/>
     <path d={physical.lakes} fill="#98b9b6"/>
     <path d={physical.rivers} fill="none" stroke="#7ca4a2" strokeWidth={1.1/k}/>
     <path d={physical.yangtze} fill="none" stroke="#5a8a96" strokeWidth={2.5/k}/>
     {b.map?.[0]==='jun26'&&eras.find(e=>e.id==='village')?.lines.filter(l=>l.kind==='river').map((r,n)=>
       <path key={n} d={draw(r.points)} fill="none" stroke="#568292" strokeWidth={(n?1.4:3.5)/k} strokeLinejoin="round"/>)}
    </g>
    <path d="M14 30V11M9 19l5-11 5 11" stroke="#332a1e" fill="none" strokeWidth="1.8"/>
    <text x="14" y="46" textAnchor="middle" fill="#29251b" fontSize="15">N</text>
    {b.towns.map(([id,dx,dy],p)=>{
      const [mx,my]=xy(id)
      const word=dots[p],code=word.replace('?','') as Tone,unknown=word==='-',wish=word.startsWith('?')
      const stroke=unknown?'#504430':ink[code]
      return <g transform={'translate('+mx+' '+my+')'} key={id}>
       {wish&&<circle r="22" stroke={stroke} strokeDasharray="4 3" strokeWidth="2" fill="#faebc998"/>}
       <path d={'M0 0L'+dx+' '+dy} stroke={stroke} strokeWidth="1.4" fill="none"/>
       {unknown?<circle r="5.6" strokeWidth="2" stroke={stroke} fill="#fff2d4"/>:
          <path d={pin[tones[code][0]]} transform="scale(1.55)" fill={color[code]} stroke="#fff8dc" strokeWidth="2" paintOrder="stroke"/>}
       <text x={dx} y={dy} textAnchor={dx>2?'start':dx<-2?'end':'middle'} fill={stroke} stroke="#fff1d1" strokeWidth="4.7" paintOrder="stroke" strokeLinejoin="round" fontSize={18} fontWeight="700" dominantBaseline="central">{b.conceal&&!j?'?':t(towns[id].name)}</text>
      </g>
    })}
   </svg>
   {b.national&&j===1&&i>0&&<div className="national-proposal">{t('延安报告　·　全国动员的主张|Yan’an report · nationwide mobilization proposed|延安の報告・全国動員の提案')}</div>}
   <div className="map-key">{t(key)}</div>
   <Pick group={1} options={b.layers} label="图层|Layer|図の切替"/>
   <small>{t('标记只及所列地点。空圈表示本层未标。|Symbols refer to the places marked. Open dots are unassigned.|記号は地点のみを示す。白丸はこの図で未指定。')}</small>
  </div>
  <Notice>{t(context)}</Notice>
  {b.map&&<button className="case-primary view-atlas" data-inspect={b.map[0]} onClick={()=>inspectMap(...b.map!)}><MapPinned/>{t('对读形势图|Compare the atlas|情勢図と見比べる')}</button>}
 </>
}
export function Village({b}:{b:Part<'village'>}){
 const {t}=useInk()
 const [gone,leave]=useDial(0),[record]=useDial(1),[check,look]=useDial(2)
 const stripe='hatch'+useId().replace(/[^a-z0-9]/gi,'')
 const fills=['transparent','url(#'+stripe+')',color.eighth,color.japan]
 const entries:Line[]=['没有续报|No further report|続報なし','两处来收款|Two rival levies|双方が交互に徴収','抗日政权一直办事|Resistance administration|抗日政権が引き続き執務','日军和伪政权掌握|Japanese and puppet rule|日本軍と傀儡政権の支配']
 const report:Line[]=[
   '河西只送来一张过宿单。|West bank · lodging for one night is all we have.|西岸から届いたのは一泊の宿帳だけだ。',
   '两头的人轮流来收款，谁也立不长久。|Both sides turn up to collect. Neither can stay for long.|両方が交替で徴収に来る。どちらも定着できない。',
   '几个月的收据同出抗日政权，地方组织一直在。来报又证实这一带仍归抗日部队掌握。|For months receipts have come from the resistance authorities. Local organizations endure. Reports confirm their forces still hold the area.|数か月にわたり抗日政権が領収書を出し、地元の組織も続いている。抗日部隊が今も一帯を掌握していることが確認できた。',
   '日军掌握铁路及附近村庄。伪政权一直收捐派差，抗日部队只是间或来住。|Japanese forces hold the line and nearby villages. Puppet officials regularly collect levies and requisition labour. Resistance units come only occasionally.|日本軍が鉄道とその周辺の村を掌握。傀儡政権が続けて徴収と労役の割当てを行い、抗日部隊が泊まるのはまれだ。']
 const title:Line[]=['证据不足，暂不归类|Too little evidence to classify|証拠不足で分類を保留','争夺中的游击区|Contested guerrilla zone|争奪中の遊撃区','有据可标的根据地|Evidence of a base|根拠地と記せる','日军占领地|Japanese occupation|日本軍占領地']
 const result:Line[]=['一夜的过宿单证明队伍来过。拿不出第二件凭据，便连是否两方争夺也定不下来。|An overnight bill puts a unit here. It cannot even establish that control is contested.|宿帳は部隊が来た証拠だ。これだけでは両方が争っているかさえ定まらない。',
 '两边都能来，哪边也坐不稳。把这块照一边的颜色涂满，第二张收款单就无处可放了。|Both sides can come and neither stays. A solid wash of one colour leaves no room for the second receipt.|両方とも来られるが定着できない。片方の色で塗りつぶせばもう一枚の領収書の置き場がない。',
 gone?'一支队伍走了，村里还有人办事，收据照旧开。根据地要在敌后经年维持，靠的正有这一层。|The unit has left, yet local officials still issue receipts. That continuing administration helps explain how a base could endure behind the lines.|一隊が去っても村では引き続き行政の仕事が行われ、領収書が出る。敵の後方で根拠地が長く続く支えがここにある。':
 '队伍还在。此处着红的根据另有几个月的记录。等队伍走后再看。|The unit is here. Several months of other records support this colour. Try moving the unit on.|部隊はまだ村にいる。赤く塗る根拠は数か月の別の記録だ。部隊が去った後を見よう。',
 '村里偶尔有抗日部队住过。控制这里的仍是日军和伪政权。|Occasional visits by a resistance unit are consistent with continued Japanese and puppet control.|抗日部隊の一時の宿泊があっても、支配を続けるのは日本軍と傀儡政権だ。']
 return <>
  <div className="study-plate town-imprint" data-case={b.kind}>
   <header>{t('村口过宿单|Village lodging bill|村の宿帳')}<span>{t(gone?'次日|Next day|翌日':'当晚|That night|当夜')}</span></header>
   <svg className="period-imprint" viewBox="0 0 340 148" aria-hidden="true">
    <defs><pattern id={stripe} patternUnits="userSpaceOnUse" width="15" height="15" patternTransform="rotate(38)">
      <path stroke={color.eighth} strokeWidth="4" d="M2 0V15"/><path stroke={color.japan} strokeWidth="4" d="M10 0V15"/>
    </pattern></defs>
    <rect width="340" height="148" fill="#f6e9c9"/>
    <path fill={check?fills[record]:'transparent'} opacity={record===1?.63:.47} d="M0 0H216Q178 55 210 74T181 150H0Z"/>
    <path d="M0 108 90 34 170 63 221 2M135 47l-65 101M77 38 41 0M251 3 290 96l-54 45" stroke="#af9567" strokeWidth="1.2" fill="none"/>
    <path d="M210 -6Q176 54 205 74T176 155" stroke="#5a838d" strokeWidth="11" fill="none"/>
    <path d="M210 -6Q176 54 205 74T176 155" stroke="#f4e9b2" strokeWidth="2" fill="none"/>
    <path d="M287-6V154" stroke="#332b21" strokeWidth="5" fill="none"/>
    <path d="M287-6V154" stroke="#49361d" strokeWidth="16" strokeDasharray="2 6"/>
    <path d="M0 121 82 86 150 87 196 100 286 71" stroke="#584625" strokeWidth="2" strokeDasharray="4 3" fill="none"/>
    {[[75,56],[100,65],[67,78],[237,47]].map(([x,y])=>
     <path key={x} d="M-14-6 0-13 14-6Z M-10-5H10V5H1V0H-3V5H-10Z" transform={'translate('+x+' '+y+')'} fill="#382719" stroke="#fcf1cc" paintOrder="stroke" strokeWidth="2"/>)}
    <path d={pin.foreign} transform="translate(287 67) scale(1.6)" fill={color.japan} stroke="#ffedce" paintOrder="stroke" strokeWidth="2"/>
    {!gone&&<path d={pin.resistance} transform="translate(102 90) scale(1.8)" stroke="#fff4dd" strokeWidth="1.4" paintOrder="stroke" fill={color.eighth}/>}
   </svg>
   <small>{t('蓝菱形为日军据点，红三角为抗日部队。地名从略，村庄为设例。|Blue diamond · Japanese post. Red triangle · resistance unit. Imagined village.|青いひし形は日本軍の拠点、赤い三角は抗日部隊。村は仮例。')}</small>
   <button className="ticket" data-reveal="0" aria-pressed={!!gone} onClick={()=>leave(1-gone)}><ChevronsRight/>{t(gone?'回到驻村当夜|Back to that night|宿泊の晩に戻す':'让部队离村|Move the unit on|部隊が村を出る')}</button>
   <Pick group={1} options={entries} label="续报|Further evidence|続報"/>
   <div>{t(report[record])}</div>
   <button data-reveal="2" className="case-primary" aria-expanded={!!check} onClick={()=>look(1-check)}>{t(check?'擦去底色|Clear the wash|色を消す':'据此着色|Colour from the record|報告をもとに色を塗る')}</button>
  </div>
  {!!check&&<Notice><b>{t(title[record])}</b>{t(result[record])}</Notice>}
 </>
}
