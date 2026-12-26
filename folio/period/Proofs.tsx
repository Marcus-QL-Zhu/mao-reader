import './Proofs.css'
import {PenLine,Send,Eye,Minus,Mail,Check,BookOpen} from 'lucide-react'
import {useInk,atText} from '../model'
import {Notice,Pick,useDial,useTurnLeaf,Tag,type Part} from './Dials'
import {countBits,type Line} from './format'
export function Margin({b}:{b:Part<'margin'>}){
 const {lang,t,article}=useInk(),[bits,set]=useDial(0)
 return <>
  <div className="study-plate margins">
   <header>{t(b.heading)}<span>{countBits(bits)} / {b.items.length}</span></header>
   {b.items.map(([at,tag,comment],i)=>{
    const marked=!!(bits&1<<i)
    return <div key={at} data-ink={i%3} data-marked={marked}>
     <button data-toggle={i} aria-pressed={marked} onClick={()=>set(bits^1<<i)}>{marked?<Minus/>:<PenLine/>} § {at+1}　{t(tag)}</button>
     <blockquote>{atText([article.id,at],lang)}</blockquote>
     {marked&&<div role="status">{t(comment)}</div>}
    </div>
   })}
  </div>
  {countBits(bits)===b.items.length&&<Notice>{t(b.finish)}</Notice>}
 </>
}
export function Post({b}:{b:Part<'post'>}){
 const {lang,t}=useInk(),[i]=useDial(0),[read,open]=useDial(1)
 const slips:Line[]=['前线归来的人|From the front|前線帰りの人','医生的手艺|His skill|医師の腕','见面和来信|Meeting and letters|面会と来信','一封回信|One reply|一通の返事']
 const labels:Line[]=['旁人的见闻|Witnesses|周囲の見聞','作者的评价|Mao’s judgement|著者の評価','亲历|First hand|直接の経験','收讫栏留空|No receipt|受領欄は空白']
 const lines:Line[]=[
  '晋察冀边区的伤病员、军民，亲身受过治疗，亲眼见过他工作。文章从这些人的见闻写到医术。|Patients and witnesses in the Shanxi–Chahar–Hebei region knew his work at first hand. The tribute moves from their experience to his skill.|晋察冀辺区には治療を受けた人、働く姿を見た人がいた。文章はその見聞から医師の腕に移る。',
  '医术一段拿八路军医务系统来作比较。这里没有病历，也没有开过几次刀的数字。|The comparison is with his peers throughout the Eighth Route Army medical service. The paragraph supplies neither case histories nor an operation count.|八路軍の医療陣のなかでその腕を評した。カルテも手術件数も書いていない。',
  '见面一次，白求恩来信多封。原文没有数出几封，也没录下信的内容。|They met once. Bethune sent many letters. We have neither an exact count nor their contents here.|会ったのは一度、届いた手紙は何通もある。数も中身もここには残されていない。',
  '回过一封。寄出去是作者晓得的事，收没收到，他还不晓得。|One reply. The writer knows he sent it. He does not know whether it arrived.|返事は一通。出したことは覚えている。相手に届いたかはわからない。']
 const n=Math.min(i+1,3)
 const text=atText(['v2-25',n],lang)
 const sample=i===0?text.slice(Math.max(0,text.search(lang==='zh'?/从前线/:lang==='ja'?/前線から/:/Of those who came back/))).split(/(?<=。|\. )/).slice(0,2).join(''):
    i===1?text.split(/(?<=。|\. )/).slice(0,lang==='zh'?1:3).join(''):text.split(/(?<=。|\. )/).slice(0,i===2?2:lang==='zh'?3:4).join('')
 return <>
  <div className="study-plate post-leaf" data-case={b.kind}>
   <header>{t('十二月二十一日|21 December|十二月二十一日')}<span>§ {n+1}</span></header>
   <Pick group={0} options={slips} label="纪念文|In memory|追悼文"/>
   <div className="post-figure">
    <div aria-hidden="true">{i<2?<BookOpen/>:i===2?<Mail/>:<Send/>}</div>
    <b>{t(labels[i])}</b>
    {t(lines[i])}
    {i>=2&&<div className="postal-track">
      <span>{t(i===2?'白求恩|Bethune|ベチューン':'毛泽东|Mao|毛沢東')}</span>
      <i aria-hidden="true" data-gap={i===3}/>
      <span>{t(i===2?'毛泽东|Mao|毛沢東':'收讫　　|Received ___|受領　　')}</span>
    </div>}
   </div>
   <button data-reveal="1" aria-expanded={!!read} className="case-primary" onClick={()=>open(1-read)}>{read?<Minus/>:<Eye/>}{t(read?'合上摘页|Close extract|閉じる':'翻开这一段|Read the extract|該当箇所を開く')}</button>
  </div>
  {!!read&&<Notice><div className="from-proof">§ {n+1}　{sample.trim()}</div></Notice>}
 </>
}

export function Deeds({b}:{b:Part<'deeds'>}){
 const {t}=useInk()
 const [i]=useDial(0),[n]=useDial(1),[on,reveal]=useDial(2)
 const turn=useTurnLeaf(i)
 const issuers:Line[]=['留空|Leave blank|空欄',...b.issuers]
 const [name,at,why,scope]=b.items[i]
 return <>
  <div className="study-plate deed-board">
   <header>{t(b.heading)}<span>{i+1} / {b.items.length}</span></header>
   <Pick label={b.heading} options={b.items.map(r=>r[0])} group={0} onChange={turn}/>
   <div className="deed">
    <strong>{t(name)}</strong>
    <div>{t(b.field)}</div>
    <Tag>{n?t(issuers[n]):'　　'}</Tag>
   </div>
   <Pick label={b.field} options={issuers} group={1} onChange={()=>reveal(0)}/>
   <button className="case-primary" data-reveal="2" aria-expanded={!!on} onClick={()=>reveal(1-on)}>{on?<Minus/>:<Eye/>}{t(on?'收回底稿|Put draft away|下書きを閉じる':'对照文件|Compare with the document|文書と照合する')}</button>
  </div>
  {!!on&&<Notice>
    <div><b>{n===at?<Check size={16}/>:<PenLine size={16}/>} {t(!at?'文件未明定|Not specified|明記なし':n===at?'与文件相符|Matches|一致':n?'改填|Revise to|修正先':'应填|Enter|記入先')}　{at?t(issuers[at]):''}</b>{t(why)}</div>
    <div>{t(scope)}</div>
  </Notice>}
 </>
}
