import {useLayoutEffect,useRef} from 'react'
import {BookOpenCheck,FileSearch,Landmark,Wheat,TrainFront,Coins,FileStack,Scale,Users,ScrollText,Map,Factory,CalendarDays,Newspaper,Film,PenLine,Milestone,ClipboardList,DoorOpen} from 'lucide-react'
import {trainPosition} from './studyMath'
import {useInk} from './model'

export function CaseEmblem({kind}:{kind:string}){
 const drawings={bonds:Coins,tenants:FileSearch,lineup:Users,debt:ScrollText,ox:Wheat,assembly:Landmark,rail:TrainFront,wage:Scale,proof:FileStack,aid:BookOpenCheck,
  minutes:Users,contact:Factory,route:Milestone,docket:ClipboardList,gate:DoorOpen,files:FileSearch,scale:Map,reel:Film,letter:PenLine,press:Newspaper,dateline:CalendarDays}
 const Symbol=drawings[kind as keyof typeof drawings]||BookOpenCheck
 return <span className="study-icon" aria-hidden="true"><Symbol/></span>
}

export function RiceSack({full,n}:{full:boolean;n:number}){
 return <svg viewBox="0 0 78 89" data-full={full} aria-hidden="true">
  <path d="M12 81Q40 87 73 80L65 77 27 78Z" fill="currentColor" opacity=".25"/>
  <g transform={'rotate('+(n%2?1.7:-1.5)+' 40 60)'}>
   <path className="sack-outline" d="M24 18L14 6 25 8 27 3 37 7 47 3 50 9 61 7 53 18Q68 28 67 50L69 69Q70 79 56 80L17 80Q5 79 8 64L10 42Q9 30 24 18Z"/>
   {full&&<>
    <path d="M25 19L20 8 34 16 29 10 41 15 50 10 49 20 59 27 43 23 55 36 45 30 36 22 26 32 30 22 15 38ZM11 48L17 37 14 60 19 56 14 75 29 74 19 79 9 75ZM65 42L63 63 47 68 63 66 53 76 37 79 61 79 68 70Z" fill="#493621"/>
    <path d="M22 17L55 17M22 21L55 20M19 44L16 63M58 35L62 55M21 72L41 71" stroke="#3b3021" strokeWidth="2" fill="none"/>
    <rect x="24" y="35" width="30" height="29" fill="#973e22"/>
    <path d="M28 48L50 48M39 37V61M30 40L34 45M48 39L44 45M38 48L29 58M40 48L50 57" fill="none" stroke="#fbdfaa" strokeWidth="2.8"/>
   </>}
  </g>
 </svg>
}
export function Plough({worked,ox}:{worked:boolean;ox:boolean}){
 return <svg viewBox="0 0 255 160" aria-hidden="true" className="plough-print">
   <rect width="255" height="160" fill="#edcf99"/>
   <circle cx="201" cy="38" r="22" fill="#bf4a29"/>
   <path fill="#947b56" d="M0 35L29 26 56 33 83 33 131 57 169 47 193 55 221 47 256 43V93H0Z"/>
   <path fill="#4d5139" d="M0 41L43 67 80 53 100 62 127 54 165 65 190 62 234 44 256 45V94H0Z"/>
   <path fill="#302f25" d="M0 60L43 77 75 74 136 68 173 71 218 64 256 44V104H0Z"/>
   <path fill="#f4d59b" d="M147 61H180V78H147ZM189 71V58H210V70Z"/>
   <path fill="#29261e" d="M141 62L158 51 177 52 186 63ZM182 60L194 52 207 50 217 58ZM153 69H163V79H153ZM199 62H205V69H199Z"/>
   <path fill="#25271d" d="M0 91L241 76 256 81V160H0Z"/>
   <g fill={worked?'#ebc887':'#a4a469'}>
    {Array.from({length:12},(_,i)=><path key={i} d={worked?'M'+(i*26-9)+' 160 l'+(84-i*9)+' -76 5 0 '+(i*9-68)+' 76Z':'M-20 '+(85+i*8)+'Q99 '+(106+i*6)+' 275 '+(82+i*5)+'L261 '+(87+i*5)+'Q107 '+(113+i*6)+' -20 '+(89+i*8)+'Z'}/>)}
   </g>
   {ox&&<g fill="#1e201c" strokeLinejoin="round" strokeLinecap="round">
     <path d="M47 93Q31 93 23 82Q45 87 48 74L75 65 96 65Q117 70 131 60L155 69 170 62 188 69 193 79 207 87 203 97 182 94 169 88 141 99 141 114 156 129 146 129 128 115 127 99Q116 105 92 102L77 100 64 116 64 130 51 132 57 110Z" stroke="#e3ba72" strokeWidth="1.3"/>
     <path d="M166 74Q140 67 146 41Q150 58 177 67M184 74Q209 67 202 46Q203 66 177 64M160 78L143 74 148 84 159 83M67 87L73 111 87 120 87 127 67 118 55 98M131 90L150 112 152 120 142 123 143 114 125 102"/>
     <g stroke="#dca667" strokeWidth="2.1" fill="none"><path d="M58 80Q74 67 93 71M71 91L68 99M116 95L127 78M170 78L179 75M194 87L192 92M47 114L56 128"/></g>
     <path stroke="#ae4727" d="M145 54L159 97" strokeWidth="5"/>
     <path d="M149 68L19 112 7 105M151 74L22 114 6 129" fill="none" stroke="#331e14" strokeWidth="3.6"/>
     <circle cx="184" cy="80" r="2" fill="#f2daaa"/>
   </g>}
 </svg>
}

const wheels=[34,112,158,191,225,264,301]
function Wheel({x}:{x:number}){
 return <g transform={'translate('+x+' 175)'}>
   <g data-rotate="">
    <circle r="13" stroke="#161c1b" strokeWidth="4" fill="#e3c487"/>
    <path d="M0 -12V12M-12 0H12M-9 -9L9 9M9 -9L-9 9" stroke="#222720" strokeWidth="3"/>
    <circle r="5" fill="#161c1b"/>
   </g>
 </g>
}
export function Train({sent,wagon}:{sent:boolean;wagon:number}){
 const {t}=useInk()
 const rack=useRef<SVGGElement>(null)
 const position=useRef(sent?1:0)
 useLayoutEffect(()=>{
   const group=rack.current!
   const spokes=group.querySelectorAll('[data-rotate]'),rod=group.querySelector('[data-rod]')!
   const start=performance.now(),from=position.current,to=sent?1:0
   const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
   let frame=0
   function run(now:number){
     const f=reduced||from===to?1:Math.min(1,(now-start)/(sent?1950:610))
     const progress=from+(to-from)*Math.max(0,f)
     position.current=progress
     const {shift,turn}=trainPosition(progress)
     group.setAttribute('transform','translate('+shift+' 0)')
     spokes.forEach(s=>s.setAttribute('transform','rotate('+turn+')'))
     const r=turn*Math.PI/180
     rod.setAttribute('transform','translate('+(6*Math.cos(r))+' '+(6*Math.sin(r))+')')
     if(f<1)frame=requestAnimationFrame(run)
   }
   run(start)
   return ()=>cancelAnimationFrame(frame)
 },[sent])
 return <svg className="train-print" viewBox="0 0 620 239" role="img" aria-label={t(sent?'这班车已经放行|The train is cleared to go|出発を許可された列車':'列车在站台等候|Train waiting at the platform|ホームで待つ列車')}>
   <defs>
     <pattern id="cut-sleepers" width="32" height="12" patternUnits="userSpaceOnUse"><path d="M0 1H18L27 11H5Z" fill="#e8cb96"/></pattern>
     <pattern id="cut-roof" width="11" height="20" patternUnits="userSpaceOnUse"><path d="M12 0L1 21" stroke="#bdab86" strokeWidth="2"/></pattern>
   </defs>
   <path fill="#f1d7a4" d="M0 0H620V239H0Z"/>
   <circle cx="454" cy="55" r="32" fill="#aa4023"/>
   {[8,17,34,42,53,82].map((n,i)=><path key={n} d={'M'+(161+i*42)+' '+n+' l'+(159-i*16)+' -3'} stroke="#e3c689" strokeWidth={i%3+1}/>)}
   <path fill="#a78d5e" d="M0 58L45 42 163 87 209 67 229 71 318 34 389 74 423 56 480 70 583 28 621 31V200H0Z"/>
   <path fill="#706340" d="M0 53L146 89 217 76 289 103 312 86 351 84 382 67 472 106 526 65 565 71 620 26V180H0Z"/>
   <path fill="#393e30" d="M0 92Q122 78 180 109L257 75 330 103 448 86 521 96 620 47V185H0Z"/>
   <path fill="#e8c999" d="M0 107L158 82 229 96V174H0Z"/>
   <path fill="#282a22" d="M0 88L134 47 266 90 251 96 131 69 0 108ZM7 67L109 26H139L2 81Z"/>
   <path fill="url(#cut-roof)" d="M0 89L131 50 253 90 131 70 0 104Z"/>
   <g fill="#1c241d">{[25,69,113,158,204].map(x=><path key={x} d={'M'+x+' 95h24v57h-24z'}/>)}</g>
   <g stroke="#23251d" fill="none" strokeWidth="2.4">{[332,480,610].map(x=><path key={x} d={'M'+x+' 49V156m-15 -99h30m-30 8h30'}/>)}<path d="M317 56Q409 91 464 56Q537 87 594 56M347 65Q399 101 495 65Q548 93 625 65"/></g>
   <path d="M0 159L620 139V239H0Z" fill="#363629"/>
   <path fill="#c5ae79" d="M0 176L620 150V156L0 179ZM0 206L620 204V207L0 209ZM20 220L361 216 315 221ZM400 230L620 211V215Z"/>
   <path d="M0 188H620V193H0Z" fill="#eacb93"/>
   <rect x="0" y="193" width="620" height="11" fill="url(#cut-sleepers)"/>
   <g stroke="#191e19"><path d="M577 185V52" strokeWidth="9"/><path d="M564 61H590" strokeWidth="5"/></g>
   <g className="semaphore" data-sent={sent}><path d="M574 53H525L535 65 525 77H574Z" stroke="#22251d" strokeWidth="2.6" fill="#b9321e"/><path d="M542 54V75" stroke="#ffebbc" strokeWidth="7"/></g>
   <g ref={rack}>
    <g fill="#131c18" stroke="#eed9a6" strokeWidth="1.6">
     <path d="M4 157H314V170H4ZM142 157V91H213V156ZM136 91V83H216V92ZM207 111H288Q309 111 309 132V158H207Z"/>
     <path d="M226 111V100Q236 86 246 100V111ZM264 112L261 84 254 75H289L282 84 280 112Z"/>
     <path fill="#ebcd93" d="M154 102H173V122H154ZM183 102H202V122H183Z"/>
     <path d="M300 127H316V146H300Z"/>
     <path d="M213 133H294M213 143H294M216 152H287M167 125V155M249 111V155M274 112V155" fill="none"/>
     <path d="M9 113H135V158H9Z"/>
     {wagon===1?<><path fill="#75412b" d="M13 104H73V156H13ZM74 110H131V156H74Z"/><path fill="none" d="M14 105L72 155M14 155L72 105M76 111L130 154M76 155L130 111"/></>:<>
       <path d="M3 105L12 97H129L140 105V157H3Z" fill={wagon===0?'#9b3e25':'#3c4732'}/>
       {[10,36,62,88,114].map(x=><path key={x} d={'M'+x+' 112h18v20h-18z'} fill="#23241f"/>)}
       {wagon===2?<path d="M9 138H131M9 146H131" fill="none"/>:<path d="M0 105H142M1 141H141" fill="none"/>}
     </>}
    </g>
    <path fill="#bd442a" d="M140 162H310V166H140Z"/>
    {wheels.map(x=><Wheel x={x} key={x}/>)}
    <path data-rod="" d="M158 175H265" fill="none" stroke="#a4371f" strokeLinecap="round" strokeWidth="5"/>
    <g opacity=".83" fill="#f8ecc9"><path d="M269 72Q284 49 251 45Q211 53 188 25Q220 37 244 28Q285 23 289 44Q293 63 269 72Z"/><path d="M209 20Q159 36 115 9Q160 22 170 13Z"/></g>
   </g>
 </svg>
}
