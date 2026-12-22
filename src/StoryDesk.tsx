import {useState} from 'react'
import {Check,ChevronRight,CornerDownRight,Newspaper,PenLine,Radio,Send} from 'lucide-react'
import {type Session,type Text} from './book'
import {L} from './edition'
import {useBook,SourceLink} from './common'
import {Extract} from './Extract'
import {chapters} from './lessons'
import {clauses,positions,recordLabels,established,identified,wireOptions,warDebrief,wiresLeft,phaseMask} from './records'
import {sound} from './sound'

type Props={sid:string;index:number;d:Session;save:(data:Partial<Session>)=>void}
export function WriteLine({d,save,name,prompt,rows=2}:{d:Session;save:Props['save'];name:string;prompt:Text;rows?:number}){
 const {t}=useBook()
 return <label className="travel-note"><span><PenLine size={15}/>{t(recordLabels[name])}</span>
   <textarea data-line={name} placeholder={t(prompt)} maxLength={rows===1?145:1500} rows={rows} value={d.lines?.[name]??''} onChange={e=>save({lines:{...d.lines,[name]:e.target.value}})}/></label>
}
export function Clauses({d,put,showOnly=false}:{d:Session;put?:(key:string,n:number)=>void;showOnly?:boolean}){
 const {t}=useBook()
 return <div className="sort-clips">
  {clauses.map(([text,agree,n,proof],i)=>{
   const key=String(100+i),v=d.choices[key]
   const decided=v===0||v===1,correct=decided&&(v===0)===agree
   if(showOnly&&!decided)return null
   return <div key={i} className={'clip '+(decided?correct?'checked':'amended':'')}>
    <b>{i+1}　{t(text)}</b>
    {showOnly?<small>{t(identified)}　{t(positions[v])}</small>:<div className="stamp-box">{positions.map((l,j)=><button key={j} data-clause={i+'-'+j} aria-pressed={v===j} onClick={()=>{sound.cue('stamp');put?.(key,j)}}>{t(l)}</button>)}</div>}
    {decided&&<div className="clip-fact" aria-live="polite">
     <strong>{correct?<Check size={16}/>:<CornerDownRight size={16}/>}{t(correct?established:L('更正 · 纪要写的是|Correction · the record shows|訂正・紀要では'))}　{t(positions[agree?0:1])}</strong>
     <p>{t(proof)}</p><Extract aid="v4-06" at={n} compact label={t(L('注〔1〕|Note 1|注〔1〕'))}/>
    </div>}
   </div>
  })}
 </div>
}
function Ticket({may,d,save}:{may:boolean;d:Session;save:Props['save']}){
 const {t}=useBook()
 const revealed=!wiresLeft(d).includes(may?1:0)
 const slips=may?[
   L('日方经报纸和广播提醒，不宜把占领徐州看成中国军事抵抗即将崩溃的信号。|The Japanese government is using press and radio to discourage the belief that taking Xuzhou directly means Chinese military resistance will collapse.|日本政府は新聞やラジオを通じ、徐州の占領で中国の軍事抵抗が直ちに崩れると見ることを戒めている。'),
   L('这是一名美国外交官对日本政府舆论引导的报告。它没有测量中国军队还能坚持多久。|This reports a US diplomat’s view of Japanese public messaging. It gives no measure of how long Chinese forces can hold out.|米国外交官が伝えたのは日本政府の報道姿勢。中国軍があとどれだけ持ちこたえられるかを測ったものではない。')
 ]:[
   L('外国军事观察员报告，中国军队在台儿庄一带反攻，把日军向北击退。|Foreign military observers report a Chinese counterattack around Taierzhuang pushing Japanese forces north.|外国の軍事観察者によると、台児荘付近で中国軍が反撃し日本軍を北へ押し戻した。'),
   L('同电又记，驻上海的日军当局仍否认中国获胜。|The same cable adds that Japanese military authorities in Shanghai still deny reports of Chinese victories.|同じ電報は、上海の日本軍当局がなお中国の勝利を否定しているとも伝える。')
 ]
 return <div className="wire-slip"><div><Radio size={17}/>{may?'322　·　1938.05.21　11:00':'531　·　1938.04.11　17:00'}</div>
   <b>{t(may?L('东京 · 美驻日大使格鲁|Tokyo · US Ambassador Grew|東京・グルー駐日米大使'):L('上海 · 美总领事高思|Shanghai · US Consul General Gauss|上海・ガウス米総領事'))}</b>
   <p>{t(slips[0])}</p>
   {revealed?<p className="wire-double">{t(slips[1])}</p>:<button className="text-btn" data-unfold onClick={()=>{sound.cue('wire');save({choices:{...d.choices,wire:(d.choices.wire||0)|(may?2:1)}})}}>{t(may?L('这封电报能说明什么？|What does this establish?|この電報から何が分かるか'):L('展开电报的下一行|Unfold the next line|次の行を開く'))}<ChevronRight size={15}/></button>}
   <small>{t(L('档案转述 · 排版复原|Archive paraphrase · reconstructed layout|史料要約・紙面再構成'))}</small>
 </div>
}
function headline(d:Session,index:number,t:ReturnType<typeof useBook>['t']){
 const opt=chapters.war[0].options?.[d.choices[0]]
 return d.lines?.[index===0?'april':'may']?.trim()||(!index&&opt?t(opt.label):'')
}
function Printed({d,month}:{d:Session;month:number}){
 const {t}=useBook(),h=headline(d,month,t)
 return h?<div className="proof-sheet">
   <span><Newspaper size={16}/> {t(L('报馆校样 · 读者拟题|Proof · your headline|校正刷り・あなたの見出し'))}　{month?'1938.05':'1938.04'}</span>
   <strong>{h}</strong>
 </div>:null
}
export function StageWork({d,put}:{d:Session;put:(k:string,n:number)=>void}){
 const {t}=useBook()
 const [later,open]=useState(!!d.choices.later)
 const list=[
  [L('防御|Defence|防御'),L('1938 年 5 月，毛认为这一阶段还未完结。日军越深入，需要维持的战线就越长。|In May 1938 Mao thought this stage unfinished. A deeper advance would require Japan to sustain a longer front.|1938年5月、毛はまだこの段階と見る。日本軍が進むほど維持すべき戦線も長くなる。')],
  [L('相持|Stalemate|持久'),L('要出现相持，他假设日军兵力受限，中国保持抵抗。他又问，占领区的治理会怎样改变双方力量？|To reach stalemate he assumes limited Japanese manpower and continued Chinese resistance. How might government of occupied areas change the balance?|日本側の兵力に限りがあり、中国側が抵抗を続けると仮定する。占領地の統治は力関係をどう変えるか。')],
  [L('反攻|Counteroffensive|反攻'),L('收复失地要靠自身力量增长，还需要国际条件与日本内部形势的变化。哪一件是 1938 年已经能确定的？|Recovery depends on growing Chinese strength, international support and change inside Japan. What could be certain in 1938?|失地の回復には自らの力の成長と国際情勢や日本国内の変化が要る。1938年に確定できたことはあるか。')]]
 const [n,choose]=useState(Math.max(0,Math.min(2,d.choices.stage||0)))
 const mask=(d.choices.phase||1)|1
 return <div className="predictions">
  <Extract aid="v2-09" at={62}/>
  <div className="stage-tabs">{list.map(([k],i)=><button key={i} data-phase={i} aria-pressed={n===i} onClick={()=>{choose(i);put('stage',i);sound.cue('paper')}}>{mask&(1<<i)?<Check size={14}/>:i+1}{t(k)}</button>)}</div>
  <p>{t(list[n][1])}</p><Extract aid="v2-09" key={n} at={63+n} compact/>
  {mask===7?<button className="text-btn" data-later onClick={()=>{if(!later)put('later',1);open(!later)}}>{t(L('拆开 1945 年的档案|Open the 1945 record|1945年の史料を開く'))}<ChevronRight size={15}/></button>:<small>{t(L('看过三个阶段，再和后来的档案对读。|Read all three before opening the later record.|三段階を読んでから後の史料と比較する。'))}</small>}
  {later&&mask===7&&<div className="later-case"><b>1945.09.02</b><p>{t(L('日本签署投降书。知道结局之后，仍要逐项查证他预想的兵力、时间和国内外条件。|Japan signed the instrument of surrender. The outcome alone cannot verify every estimate of time, forces and international conditions.|日本が降伏文書に署名した。結末が分かっても、兵力や時間、国内外の条件は個別に検討する必要がある。'))}</p><SourceLink source="instrument"/></div>}
 </div>
}
export function Desk({sid,index:i,d,save}:Props){
 const {t}=useBook()
 const seen=d.choices[i]
 const edit=(name:string,prompt:Text,rows?:number)=><WriteLine name={name} prompt={prompt} rows={rows} d={d} save={save}/>
 if(sid==='war')return <>
  {i>0&&<Printed d={d} month={0}/>}
  {i>1&&<Printed d={d} month={1}/>}
  {i<2&&<Ticket may={i===1} d={d} save={save}/>}
  {i===1&&<SourceLink source="railway"/>}
 </> 
 if(sid==='practice'){
   const first=d.choices[0],choice=chapters.practice[0].options?.[first]
   return i>0?<div className="recheck">
    {choice&&<blockquote>{t(L('我的第一印象|My first impression|私の第一印象'))}　{t(choice.label)}</blockquote>}
    {i===1&&<Extract aid="v1-02" at={90} context={t(L('毛是怎样从埋怨农民转到考察学校的？|How did Mao go from blaming the peasants to examining the school?|農民への不満から学校の検討へ、どう変わったか。'))}/>}
    {i===2&&d.choices[1]!==undefined&&<p>{t(chapters.practice[1].options![d.choices[1]].response)}</p>}
    {i===2&&edit('revise',L('对照另一所学校的材料，我现在认为……|After comparing the schools, I now think…|二つの学校を比べて、今はこう考える。'))}
    {i===2&&<p>{t(L('夜学故事出自 1927 年湖南报告。下面把你的办法和十年后《实践论》的认识过程对读。|The night school comes from the 1927 Hunan report. Compare your test with the account of knowledge written ten years later.|夜学の話は1927年の湖南報告から。十年後の『実践論』の認識過程と、自分の案を比べよう。'))}</p>}
   </div>:null
 }
 if(sid==='bertram'){
  if(i===0)return <SourceLink source="student"/>
  if(i===1)return <><Extract aid="v2-05" at={5} compact/><SourceLink source="shenyang"/></>
  return <div className="reporters-book">
   <Extract aid="v2-05" at={24} label={t(L('记者问|Question|記者の質問'))}/>
   {seen!=null&&<Extract aid="v2-05" at={25} phrase={seen===0?L('不加侮辱|neither humiliate|侮辱も'):undefined} label={t(L('受访者答|Answer|回答'))}/>}
   {edit('question',L('若能找到当时一名被俘的士兵，你想追问什么？|What would you ask a soldier who had been taken prisoner?|捕虜になった兵士に何を聞きたいか。'))}
  </div>
 }
 if(sid==='yanan'){
  if(i===0)return <p className="desk-info">{t(L('抗战仍在进行。剧团希望乡里的人愿意一起解决缺种的难题。台下有人怕，所谓大家动手，到头来又是摊派。|The war continues. Your troupe wants people to tackle a seed shortage together. Some in the audience fear another compulsory levy.|抗戦は続く。劇団は種不足を村で解決したい。客席には、また負担の割り当てではないかと心配する人もいる。'))}</p>
  const example=chapters.yanan[0].options?.[d.choices[0]]
  const text=d.lines?.first||d.memo||(example&&t(example.label))
  if(i===1)return <>
   {example&&<div className="recheck"><blockquote>{t(example.label)}</blockquote></div>}
   {edit('first',L('你走上台。第一句话怎么说？|Your first words on stage…|舞台の最初の一言は……'))}
  </>
  return <div className="recheck">{text&&<blockquote>{text}</blockquote>}
    <p><b>{t(L('开演前的疑虑 · 拟写|Before the curtain rises · imagined|開演前の心配・創作'))}</b>　{t(L('农妇来时最怕又要交种。读一遍你的台词，她能听明白种子归谁、分法由谁定吗？|The farmer came fearing she would have to hand over seed again. From your opening, can she tell who gets the seed and who decides the shares?|客席の農婦はまた種を出せと言われるのが心配だ。あなたのせりふで、誰が種を受け取り、誰が分け方を決めるか伝わるだろうか。'))}</p>
   {edit('second',L('重写第一句。台下的人还听得出谁拿主意吗？|Rewrite the opening. Who gets to decide?|書き直してみよう。決める人が分かるだろうか。'))}
  </div>
 }
 if(sid==='chongqing'){
   if(i===0)return edit('letter',L('先给她一句答复，等读完纪要再改。|Give her a first reply, then check the minutes.|まず一言返し、紀要を読んでから直そう。'))
   if(i===2)return <><div className="pact-days">
    {['10.10','10.11','10.12','10.17'].map((date,j)=><span key={j}><b>{date}</b>{t([L('签署|Signature|署名'),L('毛回延安|Mao returns|延安へ帰着'),L('公布|Release|公表'),L('干部会报告|Cadres’ report|幹部会で報告')][j])}</span>)}
    </div><SourceLink source="pactDate"/><Extract aid="v4-06" at={0}/>
    {d.lines?.letter&&<div className="recheck"><blockquote>{d.lines.letter}</blockquote></div>}
    {edit('news',L('订正家书。哪些话只能写“还在谈”？|Revise the letter. What is still under discussion?|手紙を直そう。何がまだ協議中か。'))}</>
 }
 return null
}
export function AfterChoice({sid,index:i,d,save}:Props){
 const {t}=useBook()
 if(sid==='war'&&i<2){
  const name=i?'may':'april'
  return <>
   <WriteLine name={name} rows={1} d={d} save={save} prompt={titled(i)}/>
   <Printed d={d} month={i}/>
   {i===1&&<div className="predict"><b>{t(L('另写下你的预测|Your own forecast, separately|個人の予測を別に記す'))}</b>{wireOptions.map((v,j)=><button key={j} aria-pressed={d.choices.forecast===j} onClick={()=>save({choices:{...d.choices,forecast:j}})}>{t(v)}</button>)}</div>}
  </>
 }
 if(sid==='practice'&&i===2)return <WriteLine d={d} save={save} name="test" prompt={L('看到什么现象，我就愿意改口？|What observation would change my mind?|何を見たら考えを変えるか。')}/>
 return null
}
const titled=(i:number)=>i?L('把“徐州失守”和你的推断分开写。|Separate the fall of Xuzhou from your inference.|徐州陥落と自分の推測を分けて書く。'):L('可以另拟标题，替换上面的示例。|Write your own headline to replace the example.|例と違う見出しを書いてもよい。')
export function IntoText({sid,d,goto}:{sid:string;d:Session;goto:(i:number)=>void}){
 const {t}=useBook()
 const actions=chapters[sid]
 const missing=actions.map((a,i)=>({a,i})).filter(({a,i})=>i>0&&!d.seen?.includes(String(i))&&d.choices[i]===undefined&&(!a.kind||a.kind!=='gate'))
 const cb=actions[0]?.options?.[d.choices[0]]
 const check=actions[1]?.options?.[d.choices[1]]
 const test=actions[2]?.options?.[d.choices[2]]
 return <div className="into-book">
  {missing.length>0&&<div className="unvisited"><b>{t(L('还未走过|Still to visit|未訪問'))}</b>{missing.map(({a,i})=><button className="text-btn" key={i} onClick={()=>goto(i)}>{t(a.title)}<ChevronRight size={15}/></button>)}</div>}
  {sid==='practice'?<>
   <h3>{t(L('从学校到认识问题|From school to knowledge|学校から認識の問題へ'))}</h3>
   {[
    [L('感性认识 · 看到什么|Perception · what you saw|感性的認識・見たこと'),L('你看见村民对新式小学有怨言。毛举的是初到延安的访客。|You saw complaints about school. Mao uses visitors arriving in Yan’an.|あなたは学校への不満を見た。毛の例は延安への訪問者だ。'),6],
    [L('待检验的初判|Your first hypothesis|検証前の仮説'),cb?.label||L('对照私塾和夜学，给出一个可能的解释。|Compare the two schools and form an explanation.|私塾や夜学と比べ理由を考える。'),7],
    [L('再回实践 · 如何检验|Back to practice · the test|実践に戻る・検証'),test?.label||L('选一个条件，试着改变它。|Choose one condition and change it.|条件を一つ変える。'),18]
   ].map(([name,body,n])=><div key={String(n)} className="thinking-step"><b>{t(name as Text)}</b><p>{t(body as Text)}</p>
     {n===7&&<>
       {check?<p><b>{t(check.label)}　</b>{t(check.response)}</p>:<button className="text-btn" onClick={()=>goto(1)}>{t(L('再看一次学校的材料|Revisit the school evidence|学校の資料に戻る'))}</button>}
       {d.choices[0]===0&&<p>{t(L('有人愿送孩子进私塾，还筹办夜校。只凭对新学堂的抱怨，能说他们轻视教育吗？|Some parents chose traditional schools. Villagers raised funds for night classes. Does disliking the new school mean they did not value education?|私塾に子を通わせ、夜学の資金を集める人もいた。新しい学校に不満があるだけで、教育を軽んじると言えるだろうか。'))}</p>}
       {d.lines?.revise?<blockquote>{d.lines.revise}</blockquote>:<button className="text-btn" onClick={()=>goto(2)}>{t(L('用这条线索改写解释|Revise your explanation|手がかりをもとに説明を書き直す'))} →</button>}
     </>}
     <Extract aid="v1-17" at={n as number} compact context={t(name as Text)}/></div>)}
   {d.lines?.test&&<blockquote>{d.lines.test}</blockquote>}
   <p>{t(L('实践包括生产、社会生活和试验。这里只设计了检验，还没有试办结果。你的解释仍然可以被推翻。|Practice includes production, social activity and experiment. You designed a test. No trial results have been supplied. Your explanation could still be wrong.|実践には生産、社会活動、実験が含まれる。ここで作ったのは検証案で、まだ結果はない。説明が覆る可能性もある。'))}</p>
  </>:sid==='war'?<>
   <Printed d={d} month={0}/><Printed d={d} month={1}/>
    <div className="wire-debrief">{warDebrief(d,t).map((x,i)=><p key={i}>{x}</p>)}
    {wiresLeft(d).map(i=><button key={i} className="text-btn" onClick={()=>goto(i)}>{t(i?L('补读五月电报|Check the May cable|5月の電報を確認'):L('补读四月电报|Check the April cable|4月の電報を確認'))} →</button>)}
    {phaseMask(d)!==7&&<button className="text-btn" onClick={()=>goto(2)}>{t(L('补看三个阶段|Review the three stages|三段階に戻る'))} →</button>}</div>
   {wireOptions[d.choices.forecast]&&<blockquote>{t(L('我的预测|My forecast|私の予測'))}　{t(wireOptions[d.choices.forecast])}</blockquote>}
   <p>{t(L('你怎样区分一座城的得失和整场战争的走向？对照毛写的两种急切的结论。|How do you separate the fate of a city from the war as a whole? Compare two hasty conclusions Mao discusses.|一都市の攻防と戦争全体の行方をどう分けたか。毛が取り上げる二つの早計な結論を比べよう。'))}</p>
   <Extract aid="v2-09" at={3} compact/><Extract aid="v2-09" at={4} compact/><Extract aid="v2-09" at={62}/>
  </>:sid==='bertram'?<>
   <p>{t(L('日本支持中国革命的个人、日本军队、被俘士兵，各自处在怎样的位置？分清记者的设问和毛对政策效果的预期。|Separate individual Japanese supporters, the invading army and captured soldiers. Compare the reporter’s hypothetical with Mao’s expectation.|中国革命を支えた日本の個人、侵略した日本軍、捕虜になった兵士を分けて、記者の仮定と毛の見通しを読み比べよう。'))}</p>
   <Extract aid="v2-05" at={24}/><Extract aid="v2-05" at={25} label={t(L('毛的预期|Mao’s prediction|毛の予想'))}/><Extract aid="v2-05" at={25} label={t(L('毛所述方针|Stated policy|方針の表明'))} phrase={L('不加侮辱|neither humiliate|侮辱も')}/>{d.lines?.question&&<blockquote>{d.lines.question}</blockquote>}
  </>:sid==='hunan'?<>
   <p>{t(L('一户人家可以同时是种粮人和买米人。交了租、还过债，粮缸若撑不到下次收成，米价一涨就得再借钱。|A grower may also buy rice. If the bin runs out after rent and debt, a price rise may force a new loan.|米を作る家が買い手にもなる。小作料と借金を払って次の収穫まで米が足りなければ、値上げでまた借りることになる。'))}</p>
   <Extract aid="v1-02" at={83}/><Extract aid="v1-02" at={14} compact/>
  </>:sid==='yanan'?<>
   {[d.lines?.first,d.lines?.second].map((line,i)=>line&&<blockquote key={i}>{t(i?recordLabels.second:recordLabels.first)}　{line}</blockquote>)}
   {d.lines?.first&&d.lines?.second?<p>{t(L('讲话希望把文艺纳入革命和抗战的工作。把你的两句开场白放在这个目标下看。台下的人能不能反过来改变剧团的目标？|Mao sets literature and art within revolutionary and resistance work. Compare your lines with that purpose. Could the audience change the troupe’s aim too?|講話は文芸を革命と抗戦の仕事の中に置く。二つの台詞をその目的に照らし、観客が劇団の目的まで変えられるか考えよう。'))}</p>:<p>{t(L('讲话希望把文艺纳入革命和抗战的工作。如果台下的人不同意，谁能改这出戏？|Mao places art within the work of revolution and resistance. If the audience disagrees, who can change the play?|講話は文芸を革命と抗戦の仕事の中に置く。観客が賛成しなければ、誰が芝居を変えられるか。'))} <button className="text-btn" onClick={()=>goto(d.lines?.first?2:1)}>{t(L('回去试写|Try writing a line|せりふを書いてみる'))} →</button></p>}
   {[2,3,6,7,23].map(n=><Extract key={n} aid="v3-08" at={n} compact={n!==2}/>)}
  </>:<>
    <Clauses d={d} showOnly/>
    {clauses.some((_,i)=>d.choices[100+i]===undefined)&&<button className="text-btn" onClick={()=>goto(1)}>{t(L('还有条款未核对|Review the remaining clauses|未確認の条項を読む'))}<ChevronRight size={15}/></button>}
    {d.lines?.news&&<blockquote>{d.lines.news}</blockquote>}
    <Extract aid="v4-06" at={0}/><SourceLink source="minutes"/>
  </>}
 </div>
}
