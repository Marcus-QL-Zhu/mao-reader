import './Newswire.css'
import {Check,CornerDownLeft,Eye,PenLine,Minus,ArrowRight} from 'lucide-react'
import {atText,useInk} from '../model'
import {Pick,useDial,useTurnLeaf,Notice,type Part} from './Dials'
import type {Line} from './format'

export function Register({b}:{b:Part<'register'>}){
 const {t}=useInk()
 const [n]=useDial(0),[office]=useDial(1),[show,flip]=useDial(2)
 const turn=useTurnLeaf(n)
 const [item,at,claim,act,more]=b.lists[n]
 const desks:Line[]=['待分|Unassigned|未配分',...b.desks]
 return <>
  <div className="study-plate bureau">
   <header>{t(b.heading)}<span>{n+1} / {b.lists.length}</span></header>
   <Pick group={0} label={b.heading} onChange={turn} options={b.lists.map((r,i)=>(i+1+' · '+r[0].split('|').join('|'+(i+1)+' · ')) as Line)}/>
   <div className="dispatch-strip">
     <b>{t(item)}</b>
     <small>{t('来文所述|As reported|来電の記述')}</small>{t(claim)}
     <small>{t('请求办理|Requested action|求める措置')}</small>{t(act)}
   </div>
   <small>{t('试交哪一桌办理（按事项拟分）|Choose a desk by subject (illustrative)|事項別に窓口を選ぶ（仮の分担）')}</small>
   <Pick group={1} label={item} options={desks} onChange={()=>flip(0)}/>
   {office>0&&<div className="desk-entry" role="status">
     {at===office?<Check/>:<ArrowRight/>}<b>{t(office===at?'可先由此处受理|A place to begin|ここで受け付ける': '还得转交|Refer also to|こちらにも回す')} · {t(desks[at])}</b>
   </div>}
   <button data-reveal="2" className="case-primary" aria-expanded={!!show} onClick={()=>flip(1-show)}>{show?<Minus/>:<Eye/>}{t(show?'收起待查页|Close inquiry|照会欄を閉じる':'查还缺什么|What else is needed?|不足する資料を見る')}</button>
  </div>
  {!!show&&<Notice>{t(more)}</Notice>}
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
