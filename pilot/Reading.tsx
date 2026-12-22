import {AlignLeft,ArrowUpRight,BookOpen,Languages,Map as MapIcon,NotebookPen,Undo2} from 'lucide-react'
import {Fragment, useMemo} from 'react'
import type {Lang} from '../src/book'
import {bargain} from '../src/bargain'
import {P, resultTitle, useDesk} from './desk'

const zh=(i:number)=>P.zh[i][1]
const text=(l:Lang,i:number)=>l==='zh'?zh(i):P[l][i]
// Match literal fragments from this edition. Never insert a gloss in the quoted text.
function Marked({value,phrase,notes,source}:{value:string;phrase?:string;notes:boolean;source:(i:number)=>void}){
 const pos=phrase?value.indexOf(phrase):-1
 if(pos>=0&&phrase)return <>{value.slice(0,pos)}<mark>{phrase}</mark>{value.slice(pos+phrase.length)}</>
 if(!notes||!value.includes('〔'))return <>{value}</>
 return <>{value.split(/(〔\d+〕)/gu).map((bit,n)=>{
  const match=bit.match(/^〔(\d+)〕$/)
  return match&&96+Number(match[1])<124?<button className="ref" key={n} onClick={()=>source(96+Number(match[1]))}>{bit}</button>:<Fragment key={n}>{bit}</Fragment>
 })}</>
}
export function Reading(){
 const {t,lang,paired,full,deal,trial,open,save,go,source}=useDesk()
 const outcome=deal?bargain(trial||deal).result:null
 const counterpart=lang==='zh'?'en':'zh'
 const focus=outcome==='farm'?2:outcome==='chen'||outcome==='seng'?1:0
 const phrases=[
  ['一致反对加租加押','stood united against any increase','一致して引き上げに反対した'],
  ['退佃另佃','evicting one tenant to let the land to another','別の者に貸す'],
  ['同时发生了佃农失业问题','the tenant losing his livelihood','小作人が仕事を失う']
 ]
 const note=[
  '租，原是四袋。东家要五袋，五袋收不成，还是收四袋。要他只收三袋，那又是一场斗争。报告把“不准加”同“宣传减”分开写了。|Take the four sacks again. If the landlord asks for five and fails, he still gets four. Getting him down to three is another struggle. Mao distinguishes stopping a rise from campaigning for a cut.|四袋を五袋にしたい地主が値上げを断念しても、四袋は取る。三袋にさせるとなると、もう一苦労だ。報告は値上げの禁止と引き下げの呼びかけとを書き分けている。',
  '把你的田收回，叫做退佃。转过来租给阿生或陈婶，叫做另佃。你一家不肯加，东家还有人好找。一乡的佃农都不肯加，事情便两样了。|Taking back your field is eviction. Giving it to Ah Sheng or Mrs Chen is reletting. If one family refuses a rise, the landlord can go next door. If the whole township refuses, where can he go?|あなたから田を取り上げるのが退佃、阿生や陳さんに貸し替えるのが另佃。一軒だけが断れば隣に頼める。村じゅうの小作人が断れば事情は変わる。',
  '东家另招佃户，农会不许。他说收回去自己种。一边说自家的田自然种得，一边说收了田就断了佃农的生路。报告写到这里，留下一句“尚无一致的解决办法”。|The association can prevent a new letting. Suppose the landlord wants to till his own field. One side points to his title. The other points to a tenant losing a livelihood. Here the report records no common solution.|貸し替えは農民協会が禁じた。では地主が自分で耕すと言い出したらどうか。自分の田だという側と、小作人の暮らしが断たれるという側。報告も、まだ一様の解決はないと記す。'
 ]
 const rows=useMemo(()=>full?P.zh.map((_,i)=>i):[39,40],[full])
 const line=(l:Lang,i:number)=><Marked value={text(l,i)} phrase={i===(focus?40:39)?phrases[focus][['zh','en','ja'].indexOf(l)]:undefined} source={source} notes={P.zh[i][0]!=='note'}/>
 return <article className={'inner stage reading '+(full?'full':'excerpt')}>
   <header data-anchor="start">
    <div className="kicker">{t('毛泽东　·　一九二七年三月|Mao Zedong · March 1927|毛沢東　一九二七年三月')}</div>
    <h1>{t(P.meta.titles)}</h1>
   </header>
   <div className="reading-tools" data-anchor="tools">
    <div className="switch">
     <button aria-pressed={!full} onClick={()=>full&&go(4,{full:false},'start')}>{t('选读两段|Two passages|二段を読む')}</button>
     <button aria-pressed={full} onClick={()=>!full&&source(39)}>{t('全文|Full report|全文')}</button>
    </div>
    <button className="text-link" aria-pressed={paired} onClick={()=>save({paired:!paired})}><Languages size={17}/>{t('中英对照|Show Chinese|中国語と対照')}</button>
    <button className="text-link" onClick={()=>open('source')}><BookOpen size={16}/>{t('版本|Edition|底本')}</button>
   </div>
   {full&&<div className="chapter-list" data-anchor="chapters"><AlignLeft size={17}/><select aria-label={t('选一节|Go to section|節を選ぶ')} value="" onChange={e=>{if(e.target.value)source(+e.target.value)}}>
    <option value="">{t('篇内目录　·　选一节|Jump to a section|目次から選ぶ')}</option>
    {P.zh.map(([kind],i)=>kind==='h'?<option key={i} value={i}>{text(lang,i)}</option>:null)}
   </select><button className="text-link" onClick={()=>source(39)}>{t('回到租佃两段|Return to rent|小作の二段へ')}</button></div>}
   {!full&&<div data-anchor="editor" className="editor">
    <span>{t('编者按|Editor’s note|編者より')}</span>
    <p>{t('一九二六年七八月，东家还敢加租。到十月，农会已经能把一乡的人组织起来了。次年一二月，毛泽东在湖南五县调查，三月写成这个报告。文中的“去年”，就是一九二六年。|“Last year” means 1926. Landlords demanded higher rents that summer. By October peasants were organising across whole townships. Mao visited five Hunan counties in January and February 1927 and wrote this report in March.|「昨年」は一九二六年。夏はまだ地主が値上げを迫れたが、十月には農民協会が村じゅうの人をまとめるまでになった。翌年一、二月に毛沢東が湖南の五県を調べ、三月に報告を書いた。')}</p>
   </div>}
   <div className="edition-caption" data-anchor="label">
    <span>{t('中文原文|English · draft translation|日本語・参考訳')}</span>
    {!full&&<b>{text(lang,37)}</b>}
   </div>
   {rows.map(i=>{
    const [kind]=P.zh[i]
    return <section className={'block '+kind+(i===39||i===40?' chosen':'')} key={i} data-anchor={'p'+i} data-line={i}>
      {kind==='h'?<h2>{text(lang,i)}</h2>:<p className="original" lang={lang}>{line(lang,i)}</p>}
      {paired&&<p className="paired" lang={counterpart}>{line(counterpart,i)}</p>}
    </section>
   })}
   {!full?<div className="after" data-anchor="after">
    <div className="scene-line"><span className="rule"/>{t('编者按　·　再看租帖|Editor’s note · The slip again|編者より　もう一度、証書を見る')}</div>
    {outcome&&<h2>{t(resultTitle[outcome])}</h2>}
    <p>{t(note[focus])}</p>
    <div className="reader-actions">
     <button className="text-link" onClick={()=>source(3)}><ArrowUpRight size={17}/>{t('读“组织起来”|How they organised|「組織する」を読む')}</button>
     <button className="text-link" onClick={()=>open('map',3)}><MapIcon size={16}/>{t('看考察的五县|See the five counties|調査した五県')}</button>
     <button className="text-link" onClick={()=>open('note')}><NotebookPen size={16}/>{t('写手记|Make a note|ノートに書く')}</button>
    </div>
   </div>:<button className="text-link" onClick={()=>go(4,{full:false},'start')}><Undo2 size={17}/>{t('回到两段选读|Return to the selection|選んだ二段へ戻る')}</button>}
  </article>
}
