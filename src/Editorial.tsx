import {useRef} from 'react'
import {Download,PenLine} from 'lucide-react'
import {useBook} from './common'
import {L,brand,sourceBook} from './edition'
import {find,locales,passage,saveFile} from './book'
import {stageFor} from './testimony'
import {sound} from './sound'
import './editorial.css'
import paperStyle from './editorial.css?inline'

const evidence=[
 L('上海 · 1925 年|Shanghai · 1925|上海・1925年'),
 L('湖南 · 1926 年|Hunan · 1926|湖南・1926年'),
 L('柴山洲 · 1927 年|Chaishanzhou · 1927|柴山洲・1927年'),
 L('湖南 · 1927 年|Hunan · 1927|湖南・1927年'),
 L('手记摘录|Notebook extract|手記の一節')
]
export const headline=L('给这张报样起个题目|Title your proof|紙面に見出しをつける')
export const doubt=L('读过原文后，我还想追问|After reading, I still want to ask|本文を読んで、さらに問いたいこと')
const frame=L('读者报样 · 情境创作|Reader’s proof · Historical exercise|読者の紙面・歴史体験')
const placeholder=L('此栏留白|Left blank|空欄')
const paperTitle=L('一个读者的来稿|A reader writes|一読者の寄稿')
const proofName=L('我的报样|My newspaper proof|私の紙面')
const politicalRight=L('选举权，只给人民，不给反动派。|The right to vote is given only to the people and not to the reactionaries.|選挙権は人民にだけ与え、反動派には与えない。')

export function NewHeading(){
 const {t,user,set}=useBook(),p=user.trail
 return <label className="travel-note paper-title"><span><PenLine size={16}/>{t(headline)}</span>
   <input maxLength={90} value={p.notes.headline||''} placeholder={t(paperTitle)} onChange={e=>set({trail:{...p,when:Date.now(),notes:{...p.notes,headline:e.target.value}}})}/></label>
}
export function Afterword(){
 const {t,user,set}=useBook(),p=user.trail
 return <label className="travel-note"><span><PenLine size={16}/>{t(doubt)}</span>
  <textarea rows={2} maxLength={1100} value={p.notes.afterword||''} placeholder={t(L('哪段经历会让你修改刚才的判断？|What experience might change your judgment?|何があれば先ほどの判断を変えるだろう。'))} onChange={e=>set({trail:{...p,when:Date.now(),notes:{...p.notes,afterword:e.target.value}}})}/></label>
}

export default function Editorial({current}:{current:number}){
 const {user,t}=useBook(),p=user.trail
 const ref=useRef<HTMLElement>(null),lang=user.lang
 const q=stageFor('verdict')!,k=q.people[current]?current:4,item=q.people[k]
 const top=p.notes.headline?.trim()||(k===4?t(paperTitle):t(item.caption))
 const title=t(find('v4-65')!.titles)
 const source=item.trace?t(find(item.trace[0])!.titles)+' · ¶ '+(item.trace[1]+1):item.ref?t(sourceBook[item.ref][1]):''
 const raw=passage('v4-65',6,lang).trim().match(/[^。.]+[。.]s*$/)?.[0].trim()
 const other=passage('v4-65',16,lang)
 const right=other.includes(t(politicalRight))?t(politicalRight):''
 const save=()=>{
  const node=ref.current
  if(!node)return
  // All reader text was inserted by React as text nodes. Save just the proof,
  // with no links, script, media, unselected notes, or live editing controls.
  const page='<!doctype html><html lang="'+locales[lang]+'"><head><meta charset="utf-8">'+
    '<meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; style-src &#39;unsafe-inline&#39;">'+
    '<title>'+t(brand)+' · '+t(proofName)+'</title><style>'+paperStyle+'</style></head><body class="printed-copy">'+node.outerHTML+'</body></html>'
  sound.cue('stamp')
  saveFile('before-the-ink-1949-'+lang+'.html',page,'text/html')
 }
 return <section className="proof-desk">
  <article ref={ref} className="ink-proof">
   <div className="press-line"><span>{t(frame)}</span><span>1949 · 06 · 30</span></div>
   <div className="press-logo"><i>◆</i><b>{t(brand)}</b><i>◆</i></div>
   <h3>{top}</h3>
   <div className="proof-columns">
    <section>
     <h4>{t(evidence[k])}</h4>
     {k===4?<blockquote className="selected-proof">{p.notes.evidence||t(placeholder)}</blockquote>:<>
       <p>{t(item.reply)}</p>
       <small>{t(L('查证|Check|照合'))}　{source}</small>
     </>}
    </section>
    <section>
     <h4>{t(L('我的判断|My judgment|私の判断'))}</h4>
     <p className="personal-copy">{p.notes.verdict?.trim()||t(placeholder)}</p>
    </section>
   </div>
   <section className="press-source">
    <h4>{t(L('毛泽东|Mao Zedong|毛沢東'))}　·　{title} {lang!=='zh'&&t(L('参考译稿|· draft translation|・参考訳'))}</h4>
    {raw&&<p>¶ 7　<q>{raw}</q></p>}
    {right&&<p>¶ 17　<q>{right}</q></p>}
   </section>
   {p.notes.afterword?.trim()&&<section className="press-postscript"><h4>{t(doubt)}</h4><p>{p.notes.afterword.trim()}</p></section>}
   <footer>{t(L('个人阅读练习　·　日期为文章写作时间　·　情境推演与个人判断均未刊行|Private reading exercise · The date belongs to the essay. The simulation and reader’s words are unpublished.|個人の読書記録。日付は論文の執筆日。試算と読者の意見は未発表。'))}</footer>
  </article>
  <div className="save-press"><button className="secondary" data-save-press onClick={save}><Download size={17}/>{t(L('保存这张报样|Save this proof|この紙面を保存'))}</button>
  <small>{t(L('只保存到本机。打开文件即可打印。下方改稿会同步更新报样。|A local HTML file you can open and print. Edits below update the proof.|端末に保存したファイルを開いて印刷できます。下で書き直すと紙面に反映します。'))}</small></div>
 </section>
}
