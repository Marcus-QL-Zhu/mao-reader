import type {Comparison} from './types'
import {useInk} from '../model'
import {annotations} from '../annotations'
import './leaves.css'

export function Occasion({id}:{id:string}){
 const {t}=useInk()
 return <p className="occasion">{t(annotations[id].lead)}</p>
}
export function OccasionEnd({id}:{id:string}){
 const {t}=useInk()
 return <p className="occasion-end">{t(annotations[id].why)}</p>
}

// A location diagram, not a reconstruction of the changing military perimeter.
function CityAndRegion(){
 const {t}=useInk()
 return <figure className="region-scope">
  <figcaption>{t('陕甘宁边区|Shaanxi–Gansu–Ningxia Border Region|陝甘寧辺区')}</figcaption>
  <div><b>{t('延安城|Yan’an city|延安の町')}</b><span aria-hidden="true">·····</span><b>{t('靖边 · 青阳岔|Qingyangcha, Jingbian|靖辺・青陽岔')}</b></div>
  <small>{t('两份文件的写作地点示意|Where the two documents were written, not to scale|二つの文書の執筆地の模式図')}</small>
 </figure>
}

export function Leaves({spec}:{spec:Comparison}){
 const {article,t}=useInk()
 const kind=spec.model?'编者设例|Illustration|仮定の例':{
   days:'前后经过|Chronology|経過',voices:'对照摘述|Accounts in brief|要旨の対照',ledger:'分项摘述|Breakdown|項目別の要旨'
 }[spec.form]
 return <div className="print-spread" data-form={spec.form}>
   <header>{t(kind)}<span>{t('编者整理|Editor’s summary|編集部による要約')}</span></header>
   {article.id==='v4-18'&&<CityAndRegion/>}
   <dl>{spec.lines.map(([at,caption,text],index)=>{
     const source=at<0&&spec.related?spec.related[0].slice(1).replace('-', ' · ')+' § '+(spec.related[1]+1):'§ '+(at+1)
     return <div key={index} className="print-entry">
       <dt><strong>{t(caption)}</strong><small>{source}</small></dt>
       <dd>{t(text)}</dd>
     </div>
   })}</dl>
 </div>
}
