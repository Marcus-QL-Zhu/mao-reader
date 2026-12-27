import './Newswire.css'
import {Check,CornerDownLeft,Eye,PenLine,Minus,ArrowRight} from 'lucide-react'
import {atText,useInk} from '../model'
import {Pick,useDial,Notice,type Part} from './Dials'
import type {Line} from './format'

export function Register({b}:{b:Part<'register'>}){
 const {t}=useInk()
 const [n]=useDial(0)
 const [item,claim,act,more]=b.lists[n]
 return <>
  <div className="study-plate bureau">
   <header>{t(b.heading)}</header>
   <Pick group={0} label={b.heading} options={b.lists.map((r,i)=>(i+1+' · '+r[0].split('|').join('|'+(i+1)+' · ')) as Line)}/>
   <div className="dispatch-strip">
     <b>{t(item)}</b>
     <small>{t('来文所述|As reported|届いた電報の内容')}</small>{t(claim)}
     <small>{t('请求办理|Requested action|求める措置')}</small>{t(act)}
   </div>
  </div>
  <Notice><b>{t('还缺的凭据|What is still unknown|まだ確かめたい点')}</b>{t(more)}</Notice>
 </>
}
export function Edit({b}:{b:Part<'edit'>}){
 const {lang,t,mem,article,draft}=useInk()
 const [i]=useDial(0),[printed,send]=useDial(1),[hand,take]=useDial(2)
 const id='edit-'+article.id
 const [,note,sample]=b.issues[i]
 const writing=mem.drafts[id]||''
 return <>
  <div className="study-plate copy-table">
    <header>{t(b.heading)}<span>§ {b.at+1}</span></header>
    <div className="dispatch-strip"><small>{t('原段|Printed passage|本文')}</small>{atText([article.id,b.at],lang)}</div>
    <Pick group={0} options={b.issues.map(r=>r[0])} label={b.heading}/>
    <div className="return-mail">
      <b>{t(b.address)}</b>
      {t(note)}
      <button data-reveal="2" aria-expanded={!!hand} onClick={()=>take(1-hand)}>{hand?<Minus/>:<PenLine/>}{t(hand?'收起手记|Put note away|メモを閉じる':'再写几句|Add a note|書き足す')}</button>
      {!!hand&&<label>{t('只存本机，随手记导出。|Saved locally with your journal.|この端末に保存し、手記と一緒に書き出す。')}
       <textarea rows={4} maxLength={1200} value={writing} onChange={e=>draft(id,e.currentTarget.value)}/></label>}
    </div>
    <button className="case-primary" aria-expanded={!!printed} data-reveal="1" onClick={()=>send(1-printed)}>{printed?<Minus/>:<CornerDownLeft/>}{t(printed?'退回校样|Back to proof|校正刷りに戻る':'看试改稿|Read the sample edit|試案を読む')}</button>
  </div>
  {!!printed&&<Notice><b>{t('编者试写|Sample by our editors|編集部の試案')}</b>{t(sample)}
    {writing.trim()&&<div className="private-note"><b>{t('我的附言|Your note|自分の追記')}</b>{writing}</div>}
  </Notice>}
 </>
}
