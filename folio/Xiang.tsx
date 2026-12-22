import {towns} from '../src/epochs'
import {useInk} from './model'
const dates=['1926.06','1926.07','1926.10','1927.01']
const points=[
 ['changsha',174,55,15,-5],['xiangtan',168,112,17,5],['xiangxiang',107,132,-11,4],['liling',255,146,0,22],['hengshan',157,217,14,6],['hengyang',117,273,-12,5]
] as const
const ridge='M-22 7 Q-11 4 -5 -6 L-2 -4 L2 -10 Q7 -2 11 -3 Q18 4 25 7 M-11 4 L1 -7 L-1 1 L3 -3 L10 3 M-6 4 L0 1 M1 4 L4 1'
const xiang='M96 320 Q108 290 117 273 C128 261 116 258 144 246 Q164 235 157 217 C149 202 186 192 173 176 Q165 166 185 157 Q197 146 182 137 C173 132 161 122 168 112 C175 99 161 95 181 88 Q188 81 175 71 C166 63 182 51 174 43 Q162 36 170 27 L166 -3'
const military=['#8b5117','#236659']
export function River(){
 const {t,lang,route:{cue:at},visit}=useInk()
 const detail=at===3
 return <div className="river">
  <svg className="river-map" viewBox="0 0 338 310" role="img" aria-label={dates[at]+' · '+t(visit.where)}>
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
    const c=here?'#293d46':militaryPoint?military[+(at!==0||i===5)]:detail?'#236659':'#615543'
    return <g key={place} transform={'translate('+x+' '+y+')'} fill={c}>
     {here&&<><circle r={16} fill="#294050" fillOpacity=".10"/><circle r={11} fill="none" stroke={c} strokeWidth="1.35"/></>}
     {militaryPoint?<rect x="-5.5" y="-5.5" width="11" height="11" stroke="#f8edcf" strokeWidth="1.7"/>:<circle r={here?6:detail?5:3.4} stroke="#fcf1d7" strokeWidth="1.6"/>}
     <text x={dx} y={dy} fontSize={lang==='en'?here?16:12.5:here?18:14.5} fontWeight={here||militaryPoint||detail?750:550} className="place" textAnchor={dx<0?'end':dx>0?'start':'middle'}>{t(towns[place].name)}</text>
    </g>
   })}
   <text x="322" y="297" textAnchor="end" fontSize="11" fill="#66573e">{t('湘江沿岸示意|Xiang valley · sketch|湘江流域略図')}</text>
   <text x="15" y="297" fontSize="11" fill="#65533c">{dates[at]}</text>
  </svg>
  <div className="key-strip"><span><i className="hereDot"/>{t('湘潭|Xiangtan|湘潭')}</span>
    {at===0&&<span><i className="wu"/>{t('吴、叶|Wu & Ye|呉・葉')}</span>}
    <span><i className={detail?'survey':'tang'}/>{t(detail?'其余四县|Other counties|ほかの四県':at===2?'北伐军进路回顾|Earlier advance|北伐の進路':'北伐军|Revolutionary army|北伐軍')}</span></div>
 </div>
}
