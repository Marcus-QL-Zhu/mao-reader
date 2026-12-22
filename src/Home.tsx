import {useState} from 'react'
import {ArrowRight,ArrowUpRight,BookOpen,ChevronRight,Map,MoveRight,MapPin,Menu,Footprints,ArrowLeft} from 'lucide-react'
import {useBook,SceneImage,Footer,Sheet,SourceLink} from './common'
import {DispatchCard} from './Dispatch'
import {stories,ui,L} from './edition'
import {go,read,find} from './book'
import {Extract} from './Extract'
import {Contents,journey,stepAt} from './Journey'
import {SourceMap} from './Atlas'
import {sound} from './sound'
import './opening.css'
const boys=[
 {name:L('追人的孩子|The chaser|追う子'),figure:L('我扮唐生智|I’m playing Tang Shengzhi|僕は唐生智役'),point:'tang',
  answer:L('我追，他跑。可在去年六月，我扮的这个人还退在衡阳，正向广州求援。|I chase him. Last June the man I play had fallen back to Hengyang and was asking Guangzhou for help.|追うのは僕だよ。でも去年の六月、僕の役の人は衡陽に後退し、広州に援軍を頼んでいたんだ。')},
 {name:L('跑在前面的孩子|The runner|逃げる子'),figure:L('我扮叶开鑫|I’m playing Ye Kaixin|僕は葉開鑫役'),point:'wu',
  answer:L('这回我得跑。去年六月，叶开鑫靠着吴佩孚的支持打到长沙。怎么没过多久，轮到我在前头逃了？|I have to run. In June last year Ye Kaixin reached Changsha with Wu Peifu’s backing. How did I become the one being chased?|僕が逃げる番だ。去年の六月、葉開鑫は呉佩孚の支援で長沙まで攻めた。いつの間に追われる側になったのかな。')}
]
export default function Home(){
 const {t,user}=useBook()
 const [kid,run]=useState(-1),[map,plot]=useState(false),[menu,toc]=useState(false)
 const last=Object.values(user.spots).sort((a,b)=>b.when-a.when).find(x=>find(x.id))
 const resume=user.trail.when>0?journey[stepAt(user.trail.at)]:undefined
 const boy=boys[kid]
 return <>
 <main id="main" className="front-page">
  <section className="paddy">
   <div className="paddy-picture">
    <div className="paddy-print"><SceneImage id="chase"/>
     {boys.map((x,i)=><button key={i} data-child={i} aria-label={t(x.name)} className={'child-sign child-sign-'+i} onClick={()=>{run(i);sound.cue('step',i?0.45:-.2)}}><span>{t(x.name)}</span><i/></button>)}
    </div>
   </div>
   <div className="paddy-inner wrap">
    <div className="paddy-copy">
     <div className="up-date"><span>1927</span><i/><MapPin size={15}/>{t(L('湖南 · 湘潭|Xiangtan, Hunan|湖南・湘潭'))}</div>
     <h1>{t(L('田埂上的北伐|The Northern Expedition on a paddy ridge|田の畦の北伐'))}</h1>
     <p>{t(L('两个放牛娃在追赶，一个扮唐生智，一个扮叶开鑫。军队换了旗号。你家桌上那张租帖，东家还敢照旧加租吗？|Two children play at war, one as Tang Shengzhi, the other as Ye Kaixin. Armies have changed sides. Back home, can the landlord still raise your rent?|牛飼いの子が二人、唐生智と葉開鑫になって追いかけ合う。軍の旗が変わった。家の小作証を前に、地主はこれまでどおり値上げを通せるだろうか。'))}</p>
     <div className="paddy-actions">
      <a className="primary" data-start href={'#'+(resume?user.trail.at:'thread/lease')}>{t(resume?L('继续上次的行程|Continue the journey|前回の続きへ'):L('回到半年前，接过租帖|Six months earlier · Take the lease|半年前に戻り、小作証を受け取る'))}<ArrowRight size={19}/></a>
      <button className="text-btn" onClick={()=>toc(true)}><Menu size={17}/>{t(L('全部行程|All stops|行程一覧'))}</button>
     </div>
     {resume&&<a className="resume-below" href={'#'+user.trail.at}>{resume.when}　{t(resume.name)}</a>}
    </div>
   </div>
  </section>
  <section className="front-choices wrap">
   <a href="#thread/mill"><span>1925　{t(L('上海|Shanghai|上海'))}</span><b>{t(L('追查厂门内外的枪声|Trace two shootings|二度の発砲を追う'))}<ArrowRight size={17}/></b></a>
   <a href="#atlas/jun26/tang"><span><Map size={15}/> 1926 — 1927</span><b>{t(L('北伐前后，谁控制湖南？|Who holds Hunan?|湖南を押さえたのは誰か'))}<ArrowRight size={17}/></b></a>
   <a href="#village"><span><Footprints size={16}/> 1927　{t(L('赶集这一天|Market day|市の一日'))}</span><b>{t(L('进村，赶在粮船开走之前|Enter before the boat sails|船が出る前に村に入る'))}<ArrowRight size={17}/></b></a>
  </section>
  {last&&<section className="wrap last-place"><button onClick={()=>read(last.id)}><BookOpen size={20}/><span>{t(ui.resume)}</span><strong>{t(find(last.id)!.titles)}　¶ {last.line+1}</strong><ChevronRight/></button></section>}
  <section className="bookshelf wrap">
   <header className="section-head"><h2><span className="section-sign"/>{t(L('从一篇文章进入|Enter through a text|一篇から入る'))}</h2>
    <button className="quiet" onClick={()=>go('library')}>{t(ui.browse)} <MoveRight size={19}/></button></header>
   <div className="front-scenes">
    {stories.map(s=>{
     const dest=s.id==='hunan'?'thread/lease':'scene/'+s.id
     return <article key={s.id}>
      <a href={'#'+dest} onClick={()=>sound.cue('paper')}>
       <div className="front-pic"><SceneImage id={s.id} sm/></div>
       <small>{t(s.when)}　·　{t(s.role)}</small>
       <h3>{t(s.question)}</h3>
      </a>
      <button onClick={()=>read(s.aid)}><BookOpen size={14}/>{t(s.title).replaceAll('\n',user.lang==='en'?' ':'')}<ChevronRight size={15}/></button>
     </article>
    })}
   </div>
  </section>
  <section className="features wrap">
    <button className="crossing-feature" onClick={()=>go('crossing/0')}>
      <SceneImage id="tokyo"/>
      <div><div className="kicker">{t(L('跨海专题|Across the sea|海を越えて'))}　1894 — 1937</div>
        <h2>{t(L('从东京书店到延安窑洞|From a Tokyo bookshop to Yan’an|東京の書店から延安の窰洞へ'))}</h2>
        <p>{t(L('留学生、革命者和一位远道而来的记者。|Students, revolutionaries and a visiting reporter.|留学生、革命家、遠来の記者。'))}</p>
        <span className="link-line">{t(L('打开专题|Explore|特集を開く'))}<ArrowRight size={17}/></span>
      </div>
    </button>
    <button className="atlas-feature" onClick={()=>go('atlas/apr38')}>
      <Map size={27}/><h2>{t(L('谁的命令能到这里？|Whose orders reach here?|誰の命令が届くか'))}</h2>
      <p>{t(L('对照战线、政权和地方组织，追踪一座城、一条铁路、一个农会。|Compare fronts, governments and local organisations. Follow a city, a railway or an association.|戦線や政権、地方組織を比べ、都市や鉄道、農民協会を追う。'))}</p><ArrowUpRight/>
    </button>
  </section>
  <div className="wrap"><DispatchCard/></div>
 </main><Footer/>
 {menu&&<Contents close={()=>toc(false)}/>}
 {boy&&<Sheet title={t(boy.figure)} extra="child-sheet" onClose={()=>run(-1)}>
    <div className={'child-art child-art-'+kid}><SceneImage id="chase" sm/></div>
    <p className="soft">{t(L('据考察报告复原 · 对白拟写|A game in the report · imagined speech|報告の遊びを再構成・せりふは創作'))}</p>
    <p className="v-talk">{t(boy.answer)}</p>
    <button className="text-btn" onClick={()=>run(1-kid)}><ArrowLeft size={14}/>{t(L('听另一个孩子说|Hear the other child|もう一人の話を聞く'))}</button>
    <Extract aid="v1-02" at={62}/>
    <p className="v-talk">{t(L('北伐是国民革命军从南方向北进军、讨伐北洋军阀的战争。把两张地图叠起来，看过长沙和武昌，再想想村里谁敢公开组织农会。|The National Revolutionary Army marched north against the Beiyang warlords. Compare Changsha and Wuchang on two maps. Who could now organise in the villages openly?|北伐では国民革命軍が南から北へ進み、北洋軍閥と戦った。二枚の地図で長沙と武昌を比べよう。村で公然と農民協会を組織できるのは誰だろう。'))}</p>
    <SourceLink source="frontHunan"/>
    <div className="v-ops"><button className="primary" onClick={()=>plot(true)}><Map size={16}/>{t(L('打开两张地图|Compare maps|二つの地図を比べる'))}</button><a className="text-btn" href="#thread/lease">{t(L('回家看租帖|Take the lease|小作証を読む'))}<ArrowRight size={16}/></a></div>
  </Sheet>}
 {map&&<SourceMap date="jun26" wipe point={boy.point} allowed={['jun26','jan27']} onClose={()=>plot(false)}/>}
 </>
}
