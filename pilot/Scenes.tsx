import {ArrowRight,Check,CornerDownRight,Info,Repeat2,ScrollText} from 'lucide-react'
import {bargain,same,type Deal,type Use} from '../src/bargain'
import {sound} from '../src/sound'
import {options,P,resultTitle,steps,useDesk,uses,verdict} from './desk'

function Sack({kind}:{kind:string}){
 return <svg className={'sack '+kind} viewBox="0 0 46 52" aria-hidden="true">
  <path d="M16 3q2-2 5 0l4-1 6 1-4 10 6 6c6 7 11 23 6 27-5 5-29 5-34-1-4-6 2-20 8-26l6-6z" fill="currentColor" stroke="currentColor" strokeWidth="1.2"/>
  <g stroke="#fff3d7" opacity=".72" strokeWidth="1.05" fill="none" strokeLinecap="round" strokeLinejoin="round">
   <path d="m17 11 12-.5m-12 2.7 12-.5m-8-8L22 9m5-5-1 4M19 16 12 25m13-8 3 6M10 30q-5 12 0 13m24-14q5 12 1 14M13 45q7 2 16 0"/>
   <path d="M22 41V24m0 5-3-4m3 9-6-5m6 10-7-5m7-4 4-5m-4 9 6-5m-6 10 7-5" strokeWidth="1.6"/>
  </g>
 </svg>
}
export function Opening(){
 const {t,lang,save,old}=useDesk()
 return <article className="opening">
  <header className="hero" style={{backgroundImage:'url('+P.art.hunan+')'}} data-anchor="start">
   <div><div className="kicker">{t('一九二六年七月　·　湖南湘潭|Xiangtan, Hunan · July 1926|一九二六年七月　湖南省湘潭')}</div>
   <h1>{t(steps[0][0])}</h1>
   <span className="role">{t('你家没有田，年年租田种。|You farm another man’s land.|あなたの家には田がない。毎年借りて耕す。')}</span></div>
  </header>
  <div className="inner">
   <div className="scene-line" data-anchor="speech"><span className="rule"/>{t('情境推演　·　人物、对白和账目均为虚构|Fictional scene · Invented people, dialogue and sums|仮想の場面　人物・会話・勘定は創作')}</div>
   <p>{t('禾还青，东家倒先来讲明年的租了。|The rice has yet to turn yellow. The landlord has come about next year’s rent.|稲がまだ青いうちから、地主はもう来年の小作料の話をしに来た。')}</p>
   <blockquote>{t('“明年这田还是你种。租谷添一袋，押谷也添一袋。你不肯，隔壁阿生肯。”|“You can have the field next year. One sack more in rent, one more down as security. If you won’t take it, Ah Sheng next door will.”|「来年もこの田を貸そう。小作料を一袋、保証に預ける米も一袋増やす。いやなら隣の阿生が借りるよ」')}</blockquote>
   <p data-anchor="pledge">{t('写在租帖上的租谷，要到明秋才交。另有一笔押谷，押在东家手里作保。这一袋，他现在就要。|The rent written on the slip falls due next autumn. The grain he holds as security is another matter. He wants that extra sack today.|証書に記す小作料を納めるのは来秋。別に保証の米を地主に預ける。その一袋は今すぐ寄こせという。')}</p>
   <section className="ledger" data-anchor="ledger">
    <div className="ledger-head"><h2>{t('十袋谷的分法|Ten sacks of grain|十袋の分け方')}</h2>
     <div className="switch">{[true,false].map((v,i)=><button key={i} aria-pressed={v===old} onClick={()=>{save({old:v});sound.cue('rice')}}>{t(v?'照旧租|Old rent|従来':'照新租|New rent|値上げ後')}</button>)}</div>
    </div>
    <div className="sacks" aria-hidden="true">{Array.from({length:10},(_,i)=><Sack kind={i<4?'rent':i===4?'change '+(old?'spare':'rent'):'family'} key={i}/>)}</div>
    <div className="legend">{[[old?4:5,'rent','交租|Rent|小作料'],[5,'family','口粮|Food|食いぶち'],[old?1:0,'spare','余下|Spare|残り']].map(([n,k,v])=><span key={k} className={String(k)}><i/>{t(String(v))} <b>{n}</b>{lang==='en'?'':t(' 袋|| 袋')}</span>)}</div>
    <div className="subtotal" aria-live="polite">{t(old?'去年打了十袋。交租四袋，吃掉五袋，缸里只剩一袋。|Last harvest, ten sacks. After rent and food for the whole family, just one sack left.|去年の収穫は十袋。小作料と一家の食いぶちを引くと、ちょうど一袋残った。':'明年也算打十袋。租谷一加，全年便没有余粮。押谷还得动用去年那一袋。|Say you get ten again next year. The higher rent takes the last sack. The deposit must come out of last year’s grain.|来年も十袋と見て、値上げの分で余りはなくなる。保証の米は去年の一袋から出すほかない。')}</div>
   </section>
   <p className="endline" data-anchor="one">{t('阿生比你还穷。五袋的租，他倒肯交。且到隔壁去，听听阿生自己的话。|Ah Sheng has less than you. Yet he will pay five sacks. Before you answer, go and ask him why.|阿生はあなたより貧しい。それでも五袋を納めるという。返事をする前に聞きに行こう。')}</p>
  </div>
 </article>
}
function Decision({value}:{value:Use}){
 const {t,save,draft}=useDesk()
 return <button className="decision" data-use={value} aria-pressed={draft===value} onClick={()=>{save({draft:value});sound.cue('paper')}}>
  <span className="round">{draft===value&&<Check size={14} strokeWidth={3}/>}</span><span><strong>{t(options[value][0])}</strong><small>{t(options[value][1])}</small></span></button>
}
export function Negotiation(){
 const {t,open}=useDesk()
 return <article className="inner stage negotiation">
  <header className="inset" data-anchor="start"><div><div className="kicker">{t('湘潭　·　阿生家|Xiangtan · Next door|湘潭　阿生の家')}</div>
   <h1>{t(steps[1][0])}</h1></div>
   <img src={P.art.granary} alt={t('情境画：阿生家的米缸见了底。|Illustration of the empty rice jar.|挿絵。底の見えた米びつ。')}/>
  </header>
  <p data-anchor="door">{t('你到隔壁去，阿生嫂正在舀米。瓢在缸底刮得响。你问阿生：“你哪里有谷作押？”|Next door, Ah Sheng’s wife is scooping out rice. The ladle rasps against the bottom of the jar. “Where will you get the grain for a deposit?” you ask him.|隣では阿生のおかみさんが米をすくっていた。ひしゃくが米びつの底をがりがりとこする。「預ける米がどこにあるんだい」と阿生に聞いた。')}</p>
  <blockquote>{t('“五袋租，我口头上应了。他说按了手印，就借一袋谷给我，押谷秋后再补。手印我还没按。过几日虽有短工做，今日没米下锅呀！”|“I said yes to five. He’ll lend me a sack the minute I put my thumbprint on the slip. The deposit can wait till harvest. I haven’t put my mark on it yet. There’s work in a few days. But what goes in the pot tonight?”|「口では五袋でいいと言ったよ。拇印を押せば一袋貸す、保証の米は秋でいいってさ。まだ押してはいない。あと何日かで日雇いの口があるが、今日の米がないんだ」')}</blockquote>
  <p data-anchor="cause">{t('同是一丘田，同是一个东家。走过一道篱笆，催你交谷的，倒肯借谷给人家了。|The very same field. The very same landlord. On your side of the fence he wants a sack today. On this side he offers to lend one.|同じ田、同じ地主。垣根を一つ隔てると、あなたには米を催促した人が、こちらには米を貸そうという。')}</p>
  <div className="choice-head" data-anchor="choose"><h2>{t('家里这一袋谷，只够办一件事|One sack will pay for one thing|家の一袋でできるのは一つ')}</h2>
   <button className="text-link" onClick={()=>open('people',1)}><Info size={15}/>{t('各家的底细|Households|家々の事情')}</button></div>
  <div className="decisions" role="group" aria-label={t('选一件事|Choose one|一つ選ぶ')}>{uses.map(v=><Decision value={v} key={v}/>)}</div>
  <p className="micro assumptions" data-anchor="rule">{t('先选一件事，再听东家回话。下节可以改一个条件，看看田归谁种。|Choose once, then hear the landlord’s reply. In the next part, change one condition and compare.|一つ選んで地主の返事を聞く。次の節では条件を変えて比べられる。')}</p>
 </article>
}
export function proposed(draft:Use|null):Deal{
 return {use:draft||'share',asked:false,self:false,enforced:false,door:0}
}
function variants(d:Deal):[string,Deal][]{
 if(d.use==='appeal')return [
 ['只收状子|Petition filed|受理だけ',{...d,enforced:false}],
 ['派人下乡|Officer sent|役人が来る',{...d,enforced:true}]
 ]
 if(d.use==='share')return [
 ['只约阿生|Ah Sheng only|阿生とだけ',{...d,asked:false,self:false}],
 ['也约陈婶|Ask Mrs Chen too|陳さんも誘う',{...d,asked:true,self:false}],
 ['东家能自种|Owner can farm|地主が自作',{...d,asked:true,self:true}]
 ]
 return [
 ['留谷，不依新租|Refuse the rise|値上げを断る',proposed('keep')],
 ['添押，答应加租|Pay the increase|値上げをのむ',proposed('deposit')]
 ]
}
export function Answer(){
 const {t,deal,trial,go,save}=useDesk()
 const d=trial||deal
 if(!d||!deal)return <article className="inner stage absent">
  <div className="kicker">{t('湘潭　·　新租未定|Xiangtan · No lease yet|湘潭　契約を結ぶ前')}</div>
  <h1>{t('东家还在等你的回话|He is waiting for your answer|地主はまだ返事を待っている')}</h1>
  <p>{t('家里存谷一袋。隔壁阿生正愁断炊，外头东家又来催押。你先拿个主意，再看这田落到谁家。|One sack in the house. Ah Sheng is running out of food. The landlord wants a deposit. Decide where the sack goes to see who gets the field.|家に一袋。隣の阿生の家では米が尽きかけ、地主は保証の米を取りに来る。使い道を決めれば、だれが田を耕すかがわかる。')}</p>
  <button className="text-link" onClick={()=>go(2)}>{t('去隔壁见阿生|Call on Ah Sheng|阿生の家へ')} <ArrowRight size={18}/></button>
 </article>
 const account=bargain(d), row=variants(d)
 const grain=account.pledged?'押在东家|Held as security|地主に預けた':account.cash?'留在家中|At home|家に残した':account.seng?'送了阿生|Given to Ah Sheng|阿生に渡した':'花在县里|Petition & travel|旅費と訴状'
 const outset=same(deal,d)
 return <article className="inner stage answer">
  <div className="kicker" data-anchor="start">{t('湘潭　·　七月　·　东家的回话|Xiangtan · July · The reply|湘潭　七月　地主の返事')}</div>
  <h1>{t('田归谁种|Who gets the field|田を耕すのはだれか')}</h1>
  <div className="decision-line"><CornerDownRight size={16}/><span>{t('你的主意　|Your choice · |先ほどの選択　')}{t(options[deal.use][0])}</span>
   <button className="text-link" onClick={()=>go(2,{},'choose')}><Repeat2 size={14}/>{t('回去重选|Choose again|選び直す')}</button></div>
  <div className="variation" data-anchor="variation">
   <div className="alternates">{row.map(([x,v],i)=><button key={i} data-test={i} aria-pressed={same(d,v)} onClick={()=>{save({trial:same(deal,v)?null:v});sound.cue('stamp')}}>
    <span className="round">{same(d,v)&&<Check size={13} strokeWidth={3}/>}</span>
    <span>{t(x)}{same(deal,v)&&<small>{t('原先|First|当初')}</small>}</span></button>)}</div>
  </div>
  <div className="verdict" data-anchor="answer" aria-live="polite">
   <div className="what-if">{t(outset?'照你的办法|As you chose|選んだ通りなら':'换个条件试看|Changed conditions|条件を変えると')}</div>
   {d.use==='share'&&d.asked&&<p className="pact-terms">{t(d.self?'三家仍守约。只把一件事改过来，东家自己有劳力，种得这丘田。|All three still refuse each other’s fields. Change one thing. The landlord has hands at home to do the work.|三軒の約束は同じ。一つだけ変え、地主に田を耕せる家族がいるとする。':'陈婶说：“你们也得应我一件事。明日我那丘田加租，你们两家也莫来接。”三家就此约定。|“Promise me the same,” says Mrs Chen. “If my rent goes up, neither of you takes my field.” All three households agree.|「私の田も値上げになったら、あんたたち二軒も借りないでおくれ」と陳さん。三軒でそう申し合わせた。')}</p>}
   <h2>{t(resultTitle[account.result])}</h2>
   <p>{t(verdict(d))}</p>
   <dl>
    <div><dt>{t('手里这一袋|Your last sack|手もとの一袋')}</dt><dd>{t(grain)}</dd></div>
    <div><dt>{t('明秋交租|Rent next autumn|来秋の小作料')}</dt><dd>{account.rent?account.rent+t(' 袋| sacks| 袋'):t('无田可种|No field|田を失う')}</dd></div>
    <div><dt>{t('扣除口粮还余¹|Surplus after food¹|食費を引いた余り¹')}</dt><dd>{account.left?(account.left-5)+t(account.left===6?' 袋| sack| 袋':' 袋| sacks| 袋'):t('无从算起|Unknown|算出できない')}</dd></div>
   </dl>
   <div className="micro">{t('¹ 只算这丘田，仍收十袋，一家人吃五袋。|¹ Assuming ten sacks again and five for food. Other work is outside this account.|¹ この田の収穫を十袋、一家の食いぶちを五袋とする。')}
    {' '}{t(account.pledged?'另加的押谷一袋仍是你的，眼下却拿不回来。|The added deposit is yours, but tied up.|追加で預けた一袋は今は使えない。':account.rent?'租照旧，押也没有加。|Neither rent nor deposit goes up.|小作料も保証の米も増えなかった。':'你没有另交押谷。|You paid no extra deposit.|追加の米は預けなかった。')}</div>
  </div>
  <div data-anchor="bridge" className="bridge"><ScrollText size={21}/><div>
   <h2>{t('从三家到一乡|From three homes to a township|三軒から村じゅうへ')}</h2>
   <p>{t('这一回，东家问遍近邻，肯来接田的只有阿生、陈婶两家。倘若还有第四家，第五家，单凭三家的约定就靠不住了。及至一乡的农民有了自己的组织，叫做农民协会，大家议决不加租，东家再要寻个替手，就大不容易了。|Here the landlord has asked around. Only Ah Sheng and Mrs Chen would take the field. Elsewhere, a fourth or fifth family could undo a pact between three. Once the tenants of a whole township had a peasant association and agreed to refuse an increase, finding that fourth family was another matter.|ここでは地主が近所を聞いて回り、引き受け手は阿生と陳さんだけだった。だが四軒目、五軒目があれば、三軒の約束だけでは危うい。村じゅうの小作人が農民協会に入り、値上げを断ると決めたら、四軒目はそう簡単には見つからない。')}</p>
  </div></div>
 </article>
}

