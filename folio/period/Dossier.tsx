import './Dossier.css'
import {PenLine,Eye,Check,Minus,Plus} from 'lucide-react'
import {useInk,atText} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {countBits,type Line} from './format'
import {color} from '../../src/epochs'
export function Underlines({b}:{b:Part<'underlines'>}){
 const {article,lang,t}=useInk(),[side]=useDial(0),[line]=useDial(1),[view,flip]=useDial(2)
 const [num,person,note]=b.sides[side]
 const [index,tag,exact,gloss]=b.lines[line]
 const speaker=article.id==='v4-66'
   ?line===2?'毛泽东的解释|Mao’s interpretation|毛沢東の解釈':'艾奇逊来信 · 据毛文转引|Acheson’s letter as quoted by Mao|毛沢東が引用したアチソンの書簡'
   :article.id==='v4-49'
    ?line===0?'蒋介石的声明|Chiang Kai-shek’s statement|蒋介石の声明':'毛泽东的评论|Mao’s commentary|毛沢東の論評'
    :article.id==='v4-13'?'毛泽东的答话|Mao’s reply|毛沢東の答え':'劝降书|Appeal to surrender|投降勧告文'
 const words=t(exact)
 const passage=atText([article.id,index],lang)
 const pos=passage.indexOf(words)
 const left=passage.slice(0,pos)
 const right=passage.slice(pos+words.length)
 const front=left.slice(-100).replace(lang==='en'&&left.length>100?/^\S*\s/:/^$/,''),after=right.slice(0,130).replace(lang==='en'&&right.length>130?/\s\S*$/:/^$/,'')
 const voice=atText([article.id,num],lang)
 return <>
  <div className="study-plate interline" data-case={b.kind}>
   <header>{t(article.id==='v4-66'&&line===2?speaker:b.heading)}<span>§ {index+1}</span></header>
   <Pick group={1} label={b.heading} options={b.lines.map(r=>r[1])}/>
   <small aria-live="polite">{t('标出的话出自|Highlighted words from|印を付けた言葉の出典')}　{t(speaker)}</small>
   <blockquote key={line}>{left.length>front.length&&'…'}{front}<mark>{words}</mark>{after}{right.length>after.length&&'…'}</blockquote>
   <div className="dispatch-strip"><b><PenLine size={16}/> {t(tag)}　</b>{t(gloss)}</div>
   <button className="case-primary" aria-expanded={!!view} data-reveal="2" onClick={()=>flip(1-view)}>{view?<Minus/>:<Eye/>}{t(view?'收起前后文|Fold context|前後を閉じる':b.context)}</button>
   {!!view&&<>
    {b.sides.length>1&&<Pick group={0} options={b.sides.map(s=>s[1])} label={b.context}/>}
    <small>§ {num+1}　{t(person)}</small>
    <blockquote>{voice}</blockquote>
   </>}
  </div>
  {!!view&&<Notice>{t(note)}</Notice>}
 </>
}
export function Claims({b}:{b:Part<'claims'>}){
 const {t}=useInk(),[group,change]=useDial(0),[mask,mark]=useDial(1)
 const received:Line[]=['少地户来信 · 仍缺地|Short of land · Still too little|土地の少ない家・まだ足りない','中农来信 · 田被多划|Middle peasant · Over-assessed|中農・土地を余計に取り上げられた','乡里来信 · 还没有分|Village · No allotments|村・まだ分配がない']
 const ready=!!(mask&1<<group)
 return <>
  <div className="study-plate thirds-claim" data-case={b.kind}>
   <header>{t('文中约数 · 地方|Places · rough shares|地域の概数')}<span>1947</span></header>
   <div className="place-thirds">{[0,1,2].map(i=><button key={i} data-dial="0" data-to={i} aria-pressed={i===group} onClick={()=>change(i)}>{i+1}<span>{t(i===2?'待办|Pending|未実施':'办过|Done|実施済み')}</span>{!!(mask&1<<i)&&<PenLine/>}</button>)}</div>
   <small>{t('每格拿来代表约三分之一的地方，文中没说按亩数或人口来分。三封来信都是设例。|Each block stands for about a third of the localities. Neither acreage nor population is specified. The letters are invented for the exercise.|一枠は地域のおよそ三分の一。面積や人口を基準とは書かれていない。手紙は三通とも設例。')}</small>
   <button className="case-primary" aria-pressed={ready} data-toggle={group} onClick={()=>mark(mask^1<<group)}>{ready?<Minus/>:<Eye/>}{t(ready?'收回此信|Put letter back|手紙を戻す':'拆看这里的来信|Read this letter|この地域の手紙を読む')}</button>
   {ready&&<div className="dispatch-strip">{t(received[group])}</div>}
  </div>
  <Notice><b>{t('已经办过的地方|Already covered|実施済みの地域')}　≈ 2 / 3</b>
  {ready?t(group===0?'回到分地簿查有无漏户。文中说办过而未办彻底的地方须填平补齐。|Check for omitted households. The directive seeks to make good shortfalls even where distribution has taken place.|分配簿に漏れた戸がないか確認する。実施済みでも不足を補うよう求めている。':group===1?'先查是否伤了中农利益。照文件，若有侵犯，要赔偿道歉。|Check whether a middle peasant’s interests were harmed. If so the text calls for compensation and an apology.|中農の利益が損なわれたか調べ、侵害があれば弁償して謝罪する。':'这里分地还待办。前两格即使有意见，也不能把办过的地方统统改作没有办。|Distribution is pending here. Complaints from the first two blocks would not turn all previous work into non-performance.|ここでは分配がまだだ。ほかに苦情があっても、実施済みを全て未実施には戻せない。'):t('地方的比例已填，满意的农户有几成，表上还没有这项数字。|We have a share of localities. The share of satisfied households is unknown.|地域の割合は出た。納得した農家の割合は分からない。')}</Notice>
 </>
}
