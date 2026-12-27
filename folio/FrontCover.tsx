import {type CSSProperties} from 'react'
import {BookOpen,ArrowRight,Bookmark} from 'lucide-react'
import {find,locales,languages,media} from '../src/book'
import {brand,collection} from '../src/edition'
import {plate,useInk,getRoute} from './model'
import {trail} from './catalog'
import {studies} from './studies'
import {method} from './readings'
import {sketches} from './Sketches'
import './frontcover.css'

export function FrontCover({resume}:{resume:()=>void}){
 const {t,lang,langTo,mem,open,enter}=useInk()
 const place=getRoute(mem.last,mem)
 const hasPlace=place.mode==='read'?!!mem.spots[place.id]:mem.moments[trail[place.visit].id]!==undefined
 const activity=place.mode==='read'&&mem.study===place.id&&(sketches[place.id]||(!place.at&&studies[place.id]))
 const label=activity?t(activity.title):place.mode==='read'?t(find(place.id)!.titles):t(trail[place.visit].name)
 const line=activity?t(method(place.id)):place.mode==='read'?'§ '+(place.at+1):(place.cue+1)+' / '+trail[place.visit].cues.length
 return <div className="frontcover" style={{'--wide-art':'url("'+plate('before')+'")','--tall-art':'url("'+plate('before-pocket')+'")'} as CSSProperties}>
   <div className="cover-print">
     <div className="sewn" aria-hidden="true">{[0,1,2,3].map(n=><i key={n}/>)}</div>
     <header className="imprint">
       <button onClick={()=>open('about')} data-cover="edition" title={t('版本说明|This edition|この版について')}>
        <img src={media('seal.svg')} alt=""/><span>{t('木刻版|Woodcut edition|木版画版')}</span>
       </button>
       <nav aria-label="中文 / English / 日本語">{languages.map((a,k)=><button key={a} lang={locales[a]} data-idiom={a} aria-pressed={lang===a} onClick={()=>langTo(a)}>{['中文','English','日本語'][k]}</button>)}</nav>
     </header>
     <section className="cover-title">
       <div className="imprint-years"><span>1925</span><i/><span>1949</span></div>
       <h1>{t(brand)}</h1>
       <div className="cover-caption"><b>{t(collection)}</b><i/>{t('四卷 · 一五九篇|4 vols. · 159 works|全四巻・一五九篇')}</div>
       <div className="cover-actions">
         <button data-cover="start" onClick={()=>enter(0,0)}>{t('从湖南开篇|Begin in Hunan|湖南から始める')}<ArrowRight/></button>
         <button data-cover="library" onClick={()=>open('library')}><BookOpen/>{t('全书目录|Contents|全巻目次')}</button>
       </div>
       {hasPlace&&<button className="cover-resume" data-cover="resume" onClick={resume} title={label+' · '+line}>
         <Bookmark/><b>{t('接读|Resume|続き')}</b><span>{label}</span><small>{line}</small><ArrowRight/>
       </button>}
     </section>
     <p className="sr-only">{t('封面木刻为本版创作。笔尖的墨线接着田埂，一头是挑担的人，一头是刚下工的工人。|Cover art for this edition. A line of ink runs from the brush to a field path, past porters and workers leaving a mill.|本版のための表紙絵。筆先から延びた墨の線があぜ道になり、荷を担ぐ人々と工場を出る労働者の姿が見える。')}</p>
   </div>
 </div>
}
