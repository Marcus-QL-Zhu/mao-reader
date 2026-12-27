import {useEffect,useId,useLayoutEffect,useRef,useState} from 'react'
import {ArrowLeftRight,ArrowRight,MoveHorizontal,Pause,Play,RotateCcw,Square,Volume2} from 'lucide-react'
import {useInk} from './model'
import {safe,type Words} from './catalog'
import {Choice,Frame,Quote,Passage,MapLink,Step,Cite,Write} from './Frame'
import {Recalled,CalendarTag} from './Furniture'
import {audio} from './sound'

// Jointed paper silhouettes. All shapes are drawn for this invented rehearsal.
const people=['买米人|Buyer|買い手','挑夫|Porter|担ぎ手','卖谷人|Grower|売り手']
const lines=[
 '掀开缸盖来，你看，还够吃几顿。|Lift the lid. See how many meals we have left.|米びつのふたを開けてみな。あと何食になるか。',
 '船不开，我这一肩膀就白挑了。|If the boat stays, I’ve carried this load for nothing.|船が出なきゃ、この荷はただ働きだ。',
 '一早挑了谷来，等着换钱买药哩。|I brought my grain at dawn. I need the money for medicine.|夜明けに穀物を担いで来た。薬を買う金が要るんだ。'
]
function Hinge({x,y}:{x:number;y:number}){
 return <g transform={'translate('+x+' '+y+')'}><circle r="5.5" fill="#daba72" stroke="#211712" strokeWidth="1.3"/><circle r="1.9" fill="#402117"/></g>
}
function Basket({x,turn}:{x:number;turn:number}){
 return <g transform={'translate('+x+' 3) rotate('+turn+')'}>
  <path d="M0 0L-33 127M0 0L32 127" fill="none" stroke="#21180d" strokeWidth="2.5"/>
  <path d="M-39 128Q-8 109 38 128L26 172Q-2 178 -28 171Z" fill="#502612" stroke="#21180d" strokeWidth="3"/>
  <path d="M-40 129H39M-34 138H35M-30 165H28" stroke="#e7ac4e" strokeWidth="3" fill="none"/>
  {Array.from({length:10},(_,i)=><path key={i} d={'M'+(-33+6*i)+' 141l11 20m-9 0l13 -20'} stroke="#bf7530" strokeWidth="1.8" fill="none"/>)}
 </g>
}
function Figure({role,angle,selected}:{role:number;angle:number;selected:boolean}){
 const coat=['#90371c','#23342e','#67321c'][role]
 const pow=selected?1:0
 const turn=Math.sin(angle+role)*pow
 const bow=pow*(1-Math.cos(angle))*.5
 const sleeve=role===1?-23-6*turn:-22-41*bow
 const elbow=role===1?-98+5*turn:-51-21*turn
 const hat=role===0?'M-25 -10C-63 -5 -41 -52 -21 -29C-12 -57 18 -49 24 -25L-1 -18L-16 7L-38 9Z':role===1?'M-26 -6C-46 -20 -22 -53 5 -44L23 -37L22 -28L-4 -23L-18 5L-44 7Z':'M-69 -19L-12 -57L1 -57L52 -20Q3 -13 -69 -19Z'
 return <g transform={'translate('+[158,442,744][role]+' 383) scale('+[.93,.94,-1][role]+' '+[.93,.94,1][role]+')'} strokeLinejoin="round" fill="#211812">
  <ellipse cx="0" cy="4" rx="72" ry="5" fill="#783916" opacity=".52"/>
  <g stroke="#1d1610" strokeWidth="4" fill="#27211b">
   <path d="M-39 -132L-5 -127L-5 -81L-31 -16L-14 -7Q-1 -4 -10 1L-53 0L-49 -20L-51 -80Z"/>
   <path d="M0 -122L35 -128L51 -75L44 -19L72 -7L71 0L21 -1L23 -22L7 -71L-11 -85Z"/>
   <path d="M-49 -32l25 5m-27 -16l31 7m38 -3l26 -3M20 -29l26 -3" stroke="#875928" strokeWidth="3"/>
  </g>
  <g transform={'translate(0 -124) rotate('+(role===1?10+turn*2:bow*5)+')'}>
   <path d="M-20 -45L-33 -5L-56 -4Q-35 -79 -7 -104L4 -92L7 -47Z" fill="#201613"/>
   <path d="M-29 -81L-7 -106L21 -100L38 -16L45 12L4 21L-29 14L-47 5L-33 -34Z" fill={coat} stroke="#22150e" strokeWidth="5"/>
   <path d="M-29 -82L-12 -88L22 -81M6 -95L-23 -50L17 -60M-29 -15L29 -25L37 -15L-31 -7M-42 0L-3 10L39 5" fill="none" stroke="#e0ab5d" strokeWidth="3"/>
   {Array.from({length:6},(_,i)=><path key={i} d={'M'+(-34+11*i)+' -2l6 8 4 -7 -4 2Z'} fill="#d29640"/>)}
   <g transform={'translate(8 -116) rotate('+(4+turn*7+bow*13)+')'}>
    <path d="M-13 23L-8 9Q-29 -9 -19 -28L5 -37L17 -23L19 -13L26 -6L21 -4L23 -1L19 2L23 5L19 8L20 14L10 17L6 12L7 24Z" fill="#3c1d10" stroke="#22150f" strokeWidth="2.5"/>
    <path d={hat} stroke="#241913" strokeWidth="3.5" fill={role===1?'#812d1a':role===2?'#58351b':'#211610'}/>
    {role===2&&<path d="M-53 -23L-5 -50L37 -22M-25 -22L-4 -46L10 -23" fill="none" stroke="#e2b05f" strokeWidth="2"/>}
    {role===1&&<path d="M-29 -15L-9 -27L21 -33" fill="none" stroke="#e8bb64" strokeWidth="3"/>}
    <path d="M0 -10Q9 -17 16 -11L9 -7ZM-8 -12C-20 -15 -16 1 -7 1L-7 -5" fill="#ffdd86"/>
    <circle cx="11" cy="-11" r="1.85" fill="#150f0c"/>
    <path d="M5 -18L14 -17M10 5L19 3" stroke="#edb862" strokeWidth="1.7" fill="none"/>
    {role===2&&<path d="M5 6L23 4L22 15L12 30L9 20Z"/>}
   </g>
   {role===1&&<g transform={'translate(3 -98) rotate('+(-7+turn*3)+')'}>
    <path d="M-130 2Q0 -9 130 0" fill="none" stroke="#321d12" strokeWidth="7" strokeLinecap="round"/>
    <Basket x={-121} turn={turn*4-3}/><Basket x={121} turn={-turn*4-3}/>
   </g>}
   <g transform={'translate(0 -75) rotate('+sleeve+')'}>
    <path d="M-13 -3Q-3 -20 18 -6L20 53L-13 62Z" fill={coat} stroke="#241710" strokeWidth="4.5"/>
    <path d="M-10 8L12 2M-8 14L13 8M-8 42L13 35" fill="none" stroke="#ebb254" strokeWidth="2.5"/>
    <Hinge x={0} y={0}/>
    <g transform={'translate(2 53) rotate('+elbow+')'}>
      <path d="M-10 0L9 -3L15 45L-16 47Z" fill={coat} stroke="#25170e" strokeWidth="4"/>
      <path d="M-6 49L-10 57L-4 71L1 79L4 74L2 64L8 67L5 53L9 50Z"/>
      <path d="M-15 41L12 39M-12 35L12 33" stroke="#ecbd70" strokeWidth="2.8"/>
      <Hinge x={0} y={0}/>
      <circle cx="0" cy="49" r="2.6" fill="#edbd75"/>
      <path d={'M1 49l'+(26*turn-23)+' 300'} transform={'rotate('+(-sleeve-elbow-5)+' 1 49)'} stroke="#332518" strokeWidth="1.35" opacity=".83"/>
    </g>
   </g>
  </g>
 </g>
}
function Lantern({selected,show,draft}:{selected:number;show:(i:number)=>void;draft:string}){
 const {t,lang,notify,drawer}=useInk()
 const [run,spin]=useState(false),[tick,moment]=useState(0),[spoken,say]=useState(false)
 const uid=useId().replace(/[^a-z0-9]/ig,'')
 const light='light'+uid,pattern='weave'+uid
 const voice=useRef<SpeechSynthesisUtterance|null>(null)
 const player=useRef(0)
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 const main=draft.trim()||t(lines[selected])
 const stop=()=>{
  if(voice.current){voice.current=null;speechSynthesis.cancel()}
  cancelAnimationFrame(player.current);spin(false);say(false);moment(0)
 }
 const perform=(speak:boolean)=>{
  stop()
  if(run||spoken)return
  const ms=Math.min(15000,Math.max(3900,main.length*(lang==='en'?63:165)))
  const start=performance.now()
  const play=(time:number)=>{
    const u=safe((time-start)/ms)
    const a=u*Math.PI*4
    if(!reduced)moment(a)
    if(u>=1){spin(false);moment(0);return}
    player.current=requestAnimationFrame(play)
  }
  spin(true)
  player.current=requestAnimationFrame(play)
  if(speak){
   const synth=window.speechSynthesis
   const v=synth?.getVoices().find(x=>x.localService&&x.lang.toLowerCase().startsWith(lang))
   if(v){
    const q=voice.current=new SpeechSynthesisUtterance(main.slice(0,500))
    q.voice=v;q.lang=v.lang;q.rate=.98
    q.onend=()=>{if(voice.current===q){say(false);voice.current=null}}
    q.onerror=()=>{if(voice.current===q){say(false);voice.current=null;notify(t('朗读未能启动。|Voice unavailable.|読み上げられません。'))}}
    synth.speak(q);say(true)
   }else notify(t('本机没有这个语种的离线声音。|No local voice for this language.|この言語の端末音声がありません。'))
  }
 }
 useEffect(()=>{window.speechSynthesis?.getVoices();return stop},[lang,selected,draft])
 useEffect(()=>{if(drawer)stop()},[drawer])
 const caption=t('排演　/　创作影戏|Rehearsal · Invented shadow play|稽古・創作影絵')
 return <div className="shadow-stage">
  <div className="scrim">
   <svg viewBox="0 0 900 430" aria-label={caption} role="img">
    <defs>
     <radialGradient id={light} cx={[.22,.5,.8][selected]} cy=".47" r=".7">
      <stop stopColor="#ffedbb"/><stop offset=".46" stopColor="#e8b667"/><stop offset=".86" stopColor="#986035"/><stop offset="1" stopColor="#61351d"/>
     </radialGradient>
     <pattern id={pattern} width="7" height="6" patternUnits="userSpaceOnUse"><path d="M0 0V6M0 0H7" stroke="#593718" strokeWidth=".85" opacity=".22"/></pattern>
    </defs>
    <path d="M0 0H900V430H0Z" fill={'url(#'+light+')'}/>
    <g fill="#663a22" opacity=".42">
     <path d="M0 271L128 212L164 226L233 199L307 226L390 200L540 231L580 177L734 221L793 213L900 250V382H0Z" opacity=".44"/>
     <path d="M0 214L86 249L161 273L348 242L522 278L900 206V393H0Z"/>
     <path d="M-6 133L180 78L260 107H221V253H15ZM679 270V132L761 115L881 82L929 116V286Z"/>
     <path d="M245 326L683 290L916 334V356H-15Z" fill="#f9ca7b"/>
    </g>
    {([0,1,2]).map(i=><g key={i} style={{opacity:selected===i?1:.6,cursor:'pointer'}} onClick={()=>show(i)}><rect x={i*300} width="300" height="390" fill="#0000"/><Figure role={i} angle={tick} selected={i===selected}/></g>)}
    <path d="M0 388H900V430H0Z" fill="#3c2013"/>
    <g opacity=".93" fill="#2a1810">
     <path d="M0 0H901V14Q827 77 767 35Q698 72 645 34Q579 81 501 35Q438 70 384 33Q307 77 251 32Q180 72 133 33Q74 70 0 26ZM0 5L88 31L20 183L50 367L31 402H0ZM900 5L805 21L879 210L843 391L900 420Z"/>
     <path d="M17 298L74 26M885 299L841 14" stroke="#bd5c27" fill="none" strokeWidth="7"/>
    </g>
    {Array.from({length:29},(_,j)=><g key={j} transform={'translate('+(14+j*31)+' 402)'}>
      <path d="M0 0L11 8L0 17L-11 8Z" fill="#aa5326"/><circle cy="8" r="4" fill="#f3bc6a"/>
    </g>)}
    <path d="M0 0H900V430H0Z" fill={'url(#'+pattern+')'} pointerEvents="none"/>
   </svg>
  </div>
  <div className="line-read" aria-live="polite"><small>{t(people[selected])}</small><span>{main}</span></div>
  <div className="show-controls">
   <button onClick={()=>perform(false)}>{run?<Square/>:<Play/>}{t(run?'停|Stop|止める':'试演|Play|上演')}</button>
   <button onClick={()=>spoken?stop():perform(true)} disabled={run&&!spoken}>{spoken?<Square/>:<Volume2/>}{t(spoken?'停|Stop|止める':'本机朗读|Local voice|端末の音声')}</button>
   <span>{caption}</span>
  </div>
 </div>
}

export function Playhouse(){
 const {t,mem,choice,setChoice,route:{cue:n},enter}=useInk()
 const def=safe(choice('actor'),0,2)
 const seat=safe(choice('seat',def),0,2)
 const show=(i:number)=>setChoice('seat',i)
 const text=mem.drafts.script?.trim()||t('船停在埠头，米价落了。今晚谁家好过些？|The boat is tied up and rice is cheaper. Who is better off tonight?|船が河岸で止まり、米が安くなった。今夜楽になったのはどの家だろう。')
 const altered=mem.drafts.rewrite||''
 if(!n)return <Frame title="写一场埠头戏|Write a wharf scene|河岸の芝居を書く" kind="desk" scene={<CalendarTag time="1942">{t('延安　/　文艺座谈会|Yan’an　/　Literature and art|延安　/　文芸座談会')}</CalendarTag>}>
    <p>{t('五月二日的引言，毛泽东请与会的人先说意见。三次会开过，才有五月二十三日的结论。这里借一出戏，试一试坐到台下会听见什么。|Mao opened the forum on 2 May by asking those present for their views. His conclusion came on 23 May, after three meetings. Take a seat in the audience of an imagined play.|五月二日、毛沢東は座談会の冒頭で出席者に意見を求めた。五月二十三日の「結論」では、この一か月に三度会合を開いたと述べている。ここでは架空の芝居の客席に座ってみよう。')}</p>
    <Passage id="v3-08" n={9}>{t('引言怎样收尾|The invitation to speak|「はじめに」の結び')}</Passage>
    <p>{t('借湖南埠头的谷船，编一场小戏。船给拦住了，米价也落了。先看这一句开场白。|Set a short play on a Hunan wharf. A grain boat is stopped and the price of rice falls. Read the opening line.|湖南の船着き場を舞台に、短い芝居をつくる。船が止められ、米が安くなった。まず出だしの一言を読む。')}</p>
    <p className="answer">{text}</p>
    <details className="spare-note"><summary>{t('另写开场白（可选）|Try a different opening (optional)|別の冒頭を書く（任意）')}</summary>
    <Write id="script" label="开场白|Opening line|出だしの台詞" placeholder={text} rows={2}/></details>
    <p className="aside">{t('未写时先用样句。影戏和台词为本书创作。|Leave blank to rehearse the sample. The play is invented for this reader.|空欄なら見本で稽古。影絵と台詞はこの読本のための創作。')}</p>
    <Step to={1}>{t('坐到台下听戏|Join the audience|客席へ')}</Step>
   </Frame>
 const first=choice('take')===1
 return <Frame title={n===1?'台下接了一句|A voice answers|客席から一言':'把话还给他|Give them the line|その人の口から'} art="" kind={n===1?'try':'desk'}
    scene={<Lantern selected={seat} show={show} draft={n===1?'':first?text:altered}/>}>
   {n===1?<><Recalled name="script" label={mem.drafts.script?.trim()?'我的开场白|My opening line|私の出だし':'编者例句　·　可改写|Sample line · Edit|編者の例・書き換える'} empty={text} to={15}/>
    <Choice id="seat" labels={people} initial={def}/>
    <p>{t(['空缸摆在那里，米价少一文，全家便多吃得一点。|With the jar empty, every coin saved buys a little more for the family.|米びつが空なら、一文安いだけで一家は少し多く食べられる。','台上说的是米价，他想起的是脚钱。今日没了脚钱，落了价的米也买不来。|The play speaks of prices. He thinks of the fee for loading. Without it even cheaper rice can be out of reach.|舞台で話すのは米の値、彼が思うのは運び賃。今日の賃金が入らなければ安い米も買えない。','卖谷的人也有急着用钱的。台上少说一句他的打算，台下就少坐得住一个人。|A grower may need cash urgently. Leave that out and you lose a listener.|穀物を売る方にも差し迫った事情がある。その一言が抜けると客席から一人離れる。'][seat])}</p>
    <Quote words="什么是不熟？人不熟。|Strangers to whom? To the very people they portrayed and the very public they worked for.|何になじみがないのか。人にだ。自分の描く相手、自分の作品を受け取る相手になじみがない。"/>
    <button className="inline-ref" onClick={()=>enter(4,2)}>{t('回翻米市的三笔账|Check the three accounts|米市の勘定を見る')}<ArrowRight/></button>
   </>:<>
    <p>{t('替人算一笔账，还只知道他得了几个钱。轮到他自己上台，要把这笔钱明日作什么用，也得讲出来。|The Hunan wharf exercise gave each person a gain or loss in coins. To write a line that rings true, what else would you need to know about that person’s life?|勘定で分かるのは手にした金額までだ。その人を舞台に出すには、明日その金で何をするつもりかも知らなければならない。')}</p>
    <Choice id="seat" labels={people} initial={def}/>
    <p className="answer">{altered||t(lines[seat])}</p>
    <details className="spare-note"><summary>{t('替他另写一句（可选）|Write a line for this character (optional)|この人の台詞を書く（任意）')}</summary>
    <Write id="rewrite" label="给这个人写一句台词|Give this speaker a line|この人の台詞を書く" placeholder={lines[seat]} rows={3}/></details>
    <Choice id="take" labels={[altered?'试演改稿|Revised line|改稿':'试演样句|Sample reply|返事の例',mem.drafts.script?'重听初稿|Opening line|初稿':'开场样句|Sample opening|出だしの例']}/>
    <p className="aside">{t('试演只读台上这一句。若设备有对应语种的本地声音，可朗读前五百字。|The rehearsal uses the line on stage. Voice playback requires an installed local voice. Only the first 500 characters are spoken.|舞台の台詞で稽古。端末にその言語の音声があれば最初の五百字まで読み上げる。')}</p>
    <Passage id="v3-08" n={11}>{t('五月二十三日 · 三次会上的争论|23 May · Debate across three meetings|五月二十三日　三度の会合での議論')}</Passage>
    <Passage id="v3-08" n={19}>{t('作者说的四种人|The four groups in the speech|作品の受け手はどんな人々か')}</Passage>
   </>}
  </Frame>
}
