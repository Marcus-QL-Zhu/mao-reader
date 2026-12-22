import {useState} from 'react'
import {ArrowUpRight,BookOpen} from 'lucide-react'
import type {Personal} from '../src/book'
import {L} from '../src/edition'
import {AppContext} from '../src/common'
import {Chart} from '../src/Chart'
import {byDate,color,familyOf,palette,towns} from '../src/epochs'
import {useDesk} from './desk'
const dates=['1926.06','1926.07','1926.10','1927.01']
const view=[
 ['省城与衡阳，各有一支军队|Two armies in Hunan|長沙と衡陽に二つの軍',
  '叶开鑫有吴佩孚撑腰，占着省城长沙。唐生智退到衡阳，向广州求援，六月编作国民革命军第八军。湘潭正在两地之间。那时农会还在秘密中活动。|Ye Kaixin, backed by Wu Peifu, held Changsha. Tang Shengzhi fell back on Hengyang and appealed to Guangzhou. In June his force became the Eighth Army of the National Revolutionary Army. Xiangtan lay between them. Peasant associations still met in secret.|呉佩孚を後ろ盾に葉開鑫が省都長沙を押さえた。衡陽に退いた唐生智は広州に援軍を求め、六月に国民革命軍第八軍となった。その間にあるのが湘潭。当時の農民協会はまだひそかに活動していた。'],
 ['北伐军到了长沙|The march reaches Changsha|北伐軍が長沙に入る',
 '农民自己办的农民协会，简称农会。七月北伐军进长沙，沿路有农会会员引路、挑担子。农会虽能公开办了，力量还小，东家照旧敢加租。|As the National Revolutionary Army advanced on Changsha in July, members of peasant associations served as guides and porters. The peasants could now organise openly. They still lacked the strength to stop rent increases.|農民自身の組織が農民協会である。七月、北伐軍が長沙に入った。会員が道を案内し、荷を担いだ。協会は表立って動けるようになったが、まだ地主の値上げを止める力はなかった。'],
 ['十月，东家不敢再提加租|October · The rent demands stop|十月、値上げを言い出せなくなる',
 '北伐军打到了武昌。湖南农会原有会员不过三四十万。据报告所引的统计，单是十月、十一月两个月，新入会的就有约一百万人。|The army reached Wuchang. Mao put association membership in Hunan at 300,000 to 400,000 before the surge. About a million more joined in October and November alone, according to the figures he cited.|北伐軍は武昌に達した。それまで湖南の農民協会の会員は三、四十万人。報告の引いた統計によれば、十月と十一月の二か月だけで新たに約百万人が加入した。'],
 ['五县调查，三十二天|Five counties in 32 days|五県を歩いた三十二日',
 '一月四日到二月五日，毛泽东在图上这五县开调查会。他说，乡下听来的许多道理，同在汉口、长沙从绅士那里听来的，完全相反。|Between 4 January and 5 February Mao held meetings in these five counties. Much of what he heard in the countryside, he wrote, flatly contradicted what the gentry had told him in Hankou and Changsha.|一月四日から二月五日まで、毛沢東は図の五県で調査会を開いた。農村で聞いた話の多くは、漢口や長沙の郷紳から聞かされた話とまるで逆だったという。']
]
const lookup=[
 [3,'报告　·　组织起来|How they organised|報告・組織の経過'],
 [3,'报告　·　农会如何由秘密转为公开|How the associations came into the open|報告・秘密から公然活動へ'],
 [25,'报告　·　入会的人数|Membership figures|報告・会員の数'],
 [1,'报告　·　调查的来历|Mao’s opening account|報告・調査のいきさつ']
] as const
const points=[
 ['changsha',174,55,15,-5],['xiangtan',168,112,17,5],['xiangxiang',107,132,-11,4],['liling',255,146,0,22],['hengshan',157,217,14,6],['hengyang',117,273,-12,5]
] as const
const ridge='M-22 7 Q-11 4 -5 -6 L-2 -4 L2 -10 Q7 -2 11 -3 Q18 4 25 7 M-11 4 L1 -7 L-1 1 L3 -3 L10 3 M-6 4 L0 1 M1 4 L4 1'
const xiang='M96 320 Q108 290 117 273 C128 261 116 258 144 246 Q164 235 157 217 C149 202 186 192 173 176 Q165 166 185 157 Q197 146 182 137 C173 132 161 122 168 112 C175 99 161 95 181 88 Q188 81 175 71 C166 63 182 51 174 43 Q162 36 170 27 L166 -3'
const military=['#8b5117','#236659']
function River(){
 const {t,lang,at}=useDesk()
 const detail=at===3
 return <div className="river">
  <svg className="river-map" viewBox="0 0 338 310" role="img" aria-label={t(view[at][0])+' · '+t(view[at][1])}>
   <defs>
    <pattern id="field" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#7c643e" strokeWidth=".6" fill="none" opacity=".21"/></pattern>
    <marker id="march" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.8" markerHeight="4.8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10L2 5Z" fill={military[1]}/></marker>
    <marker id="retreat" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.8" markerHeight="4.8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10L2 5Z" fill={military[0]}/></marker>
   </defs>
   <path fill="url(#field)" d="M0 0h338v310H0z"/>
   <g fill="none" stroke="#878268" strokeWidth="1.15" opacity=".47">{[[18,98,1.18],[25,110,.8],[71,86,.7],[95,74,1],[224,101,.68],[277,85,1.1],[306,100,.7],[57,193,.72],[285,225,1],[259,239,.68],[278,249,.9],[290,46,.74],[236,277,1.15],[14,225,1],[75,207,1]].map(([x,y,z],i)=><path d={ridge} key={i} transform={'translate('+x+' '+y+') scale('+z+')'}/>)}</g>
   <g fill="none" stroke="#729da3" strokeWidth="1.7" opacity=".79">
    <path d="M-8 151 C20 139 22 122 38 148S78 127 107 132 Q137 124 136 112 Q146 98 166 114M341 124 C304 128 289 166 255 146 S212 119 184 141M-12 251 C34 252 46 228 64 248 S103 264 117 273M204 310 Q217 278 179 266 L152 249 L141 247"/>
    <path strokeWidth="5.1" d={xiang}/><path strokeWidth="1.5" stroke="#c5d8d5" d={xiang}/>
   </g>
   <text x="202" y="196" transform="rotate(-25 202 196)" className="water-label">{t('湘 江|Xiang R.|湘 江')}</text>
   <g transform="translate(22 32)"><path d="M0 -10L5 6L0 4L-5 6Z" fill="#514738"/><text x="0" y="-13" fontSize="10" textAnchor="middle">N</text></g>
   {!detail&&<g>
    <path d={at===0?'M139 12 Q128 33 148 62':at===1?'M138 260 Q177 218 140 162 Q126 120 156 61':'M138 260 Q177 218 140 162 Q126 120 156 61 Q128 30 142 11'} strokeWidth="3.2" strokeDasharray={at===2?'6 4':undefined} fill="none" stroke={military[+(at!==0)]} markerEnd={at===0?'url(#retreat)':'url(#march)'}/>
    <text x="158" y="19" className="map-side" fill={at===0?military[0]:military[1]}>{t(at===0?'吴佩孚援叶|Wu backs Ye|呉が葉を支援':at===1?'往武昌|To Wuchang|武昌へ':'至武昌|Wuchang|武昌まで')}</text>
    <text x="189" y="68" fill={military[+(at!==0)]} className="map-side">{t(at===0?'叶开鑫部|Ye Kaixin|葉開鑫軍':'北伐军|Northern Expedition|北伐軍')}</text>
    <text x="128" y="278" fill={military[1]} className="map-side">{t('唐生智部|Tang Shengzhi|唐生智軍')}</text>
   </g>}
   {points.map(([place,x,y,dx,dy],i)=>{
    if(detail&&i===5)return null
    const here=i===1, militaryPoint=!detail&&(i===0||i===5)
    const c=here?'#a53121':militaryPoint?military[+(at!==0||i===5)]:detail?'#236659':'#615543'
    return <g key={place} transform={'translate('+x+' '+y+')'} fill={c}>
     {here&&<><circle r={16} fill="#a23421" fillOpacity=".10"/><circle r={11} fill="none" stroke={c} strokeWidth="1.35"/></>}
     {militaryPoint?<rect x="-5.5" y="-5.5" width="11" height="11" stroke="#f8edcf" strokeWidth="1.7"/>:<circle r={here?6:detail?5:3.4} stroke="#fcf1d7" strokeWidth="1.6"/>}
     <text x={dx} y={dy} fontSize={lang==='en'?here?16:12.5:here?18:14.5} fontWeight={here||militaryPoint||detail?750:550} className="place" textAnchor={dx<0?'end':dx>0?'start':'middle'}>{t(towns[place].name)}</text>
    </g>
   })}
   <text x="322" y="297" textAnchor="end" fontSize="11" fill="#66573e">{t('湘江沿岸示意|Xiang valley · sketch|湘江流域略図')}</text>
   <text x="15" y="297" fontSize="11" fill="#65533c">{dates[at]}</text>
  </svg>
  <div className="key-strip"><span><i className="here"/>{t('你的村子在湘潭|Your county|あなたのいる湘潭')}</span>
    {at===0&&<span><i className="wu"/>{t('吴、叶|Wu & Ye|呉・葉')}</span>}
    <span><i className={detail?'survey':'tang'}/>{t(detail?'其余四县|Other counties|ほかの四県':at===2?'北伐军进路回顾|Earlier advance|北伐の進路':'北伐军|Revolutionary army|北伐軍')}</span></div>
 </div>
}
function National({late,onChange}:{late:boolean;onChange:(late:boolean)=>void}){
 const {t,lang}=useDesk()
 const [active,choose]=useState('')
 const date=byDate(late?'jan27':'jun26')
 const pick=date.groups.find(g=>g.id===active)||date.groups.find(g=>g.id===date.start)||date.groups[0]
 const era={...date,title:L(late?'北伐后的军事形势|After the advance|北伐の進展':'北伐前的军事形势|Before the march|北伐前の情勢')}
 return <>
  <div className="dates">{[false,true].map((v,i)=><button key={i} aria-pressed={late===v} onClick={()=>{choose('');onChange(v)}}>{dates[i*3]}</button>)}</div>
  <AppContext.Provider value={{user:{lang} as Personal,t,langSwitch:()=>{},set:()=>{},about:()=>{},toast:()=>{}}}>
   <Chart era={era} chosen={pick.id} onChange={v=>choose(v.id)}/>
  </AppContext.Provider>
  <div className="map-index"><select value={pick.id} aria-label={t('选择一支势力|Select a force|勢力を選ぶ')} onChange={e=>choose(e.target.value)}>{date.groups.map(g=><option key={g.id} value={g.id}>{t(g.name)}</option>)}</select></div>
  <div className="national-copy">
   <div className="micro" style={{color:color[pick.tone]}}>{t(palette[familyOf(pick)].label)}</div><h3>{t(pick.name)}</h3><p>{t(pick.fact)}</p>
   <div className="micro">{t('色块示大致势力范围，交叠处控制不一。箭头示主要进军方向。拖动看图。|Shading approximates spheres of influence. Control varied where areas overlap. Arrows show major advances. Drag to pan.|色面はおおよその勢力範囲。重なる所では支配が一様でない。矢印は主な進軍方向。ドラッグで移動。')}</div>
  </div>
 </>
}
export function Atlas(){
 const {t,at,save,source,open,step}=useDesk()
 const [wide,setWide]=useState(false)
 const [late,setLate]=useState(at>=2)
 return <div className="map">
  <div className="map-top"><div className="switch">
   <button aria-pressed={!wide} onClick={()=>setWide(false)}>{t('湘江沿岸|Xiang valley|湘江流域')}</button>
   <button aria-pressed={wide} onClick={()=>{setLate(at>=2);setWide(true)}}>{t('各地势力|Across China|各地の勢力')}</button>
  </div><button className="icon" onClick={()=>open('source')} aria-label={t('地图出处|Map sources|地図の出典')} title={t('地图出处|Map sources|地図の出典')}><BookOpen size={17}/></button></div>
  {wide?<National late={late} onChange={setLate}/>:<>
    <div className="dates">{dates.map((x,i)=><button key={i} aria-pressed={at===i} onClick={()=>save({at:i})}>{x}</button>)}</div>
    <River/>
    <div className="dispatch" aria-live="polite">
     <h3>{t(at===2&&step<=3?'三个月后，东家不敢再提加租|Three months later, the demands stop|三か月後、値上げを迫れなくなる':view[at][0])}</h3><p>{t(view[at][1])}</p>
     <button className="text-link" onClick={()=>source(lookup[at][0])}><ArrowUpRight size={16}/>{t(lookup[at][1])}</button>
    </div>
   </>}
 </div>
}
