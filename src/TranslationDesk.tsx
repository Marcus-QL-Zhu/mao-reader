import {Extract} from './Extract'
import {useState} from 'react'
import {SourceLink,useBook} from './common'
import {L} from './edition'

/** An editorial resetting. Readings are from the sources linked beside the samples. */
export function TranslationDesk(){
 const {t}=useBook()
 const [terms,switchSample]=useState(false)
 const labels=[L('开篇第一句|Opening line|冒頭の一句'),L('怎样称呼两类人|Names for two classes|階級の呼び名')]
 return <figure className="type-comparison">
  <div className="sample-tabs">
   {labels.map((label,k)=><button key={k} aria-pressed={k===Number(terms)} onClick={()=>switchSample(!!k)}>{t(label)}</button>)}
  </div>
  <div className="specimen" key={Number(terms)} aria-live="polite">
   <div className="specimen-en">
    <small>1888 · English</small>
    <div lang="en">{terms?<>Bourgeois <i>/</i> Proletarian</>:<>A <b>spectre</b> is haunting Europe</>}</div>
   </div>
   <div className="specimen-pair">
    <div>
     <small>1906 · 日本語</small>
     <span lang="ja">{terms?<><b>紳士</b><i>・</i>平民</>:<>一個の<b>怪物</b>欧州を徘徊す。</>}</span>
     <em>{t(L('幸德秋水、堺利彦|Kōtoku & Sakai|幸徳秋水・堺利彦'))}</em>
    </div>
    <div>
     <small>1920 · 中文</small>
     <span lang="zh-Hans">{terms?<><b>有产者</b><i>・</i>无产者</>:<>有一个<b>怪物</b>，在欧洲徘徊着</>}</span>
     <em>{t(L('陈望道|Chen Wangdao|陳望道'))}</em>
    </div>
   </div>
   <p>{terms?t(L('“绅士、平民”让你联想到身份，还是财产？换成“有产者、无产者”，你会怎样划分？|The Japanese terms suggest “gentlemen” and “commoners”. Chen’s terms suggest people with or without property. Would you group the same people together?|「紳士」と「平民」からは何が浮かぶだろう。「有産者」と「無産者」に言い換えても、同じ人が同じ側に入るだろうか。')):t(L('“怪物”有形吗？读到这个词时，你脑中出现的形象和“幽灵”一样吗？|Both translators chose the same two characters, 怪物, meaning “monster”. Do you picture the same thing when you hear “spectre”?|「怪物」と「幽霊」。この二つの言葉から同じ姿を思い浮かべるだろうか。'))}</p>
  </div>
  <figcaption>{t(L('节选与词语对照，按研究文献重新排印。中文转为简体。|Opening fragments and selected terms reset in modern type. Chinese is in simplified characters.|冒頭の一部と用語を文献から組み直したもの。中国語は簡体字で表記。'))}</figcaption>
 </figure>
}

export function TranslationSources(){
 const {t}=useBook()
 return <>
  <div className="source-list">{(['manifestoEnglish','manifestoJapan','manifestoChina','manifestoStudy'] as const).map(k=><SourceLink key={k} source={k}/>)}</div>
  <Extract aid="v1-01" at={3} label={t(L('1925 · 作者说的“中产阶级”指谁？|1925 · Who counts as the “middle class” here?|1925年・ここでいう「中産階級」は誰か'))}/>
  <Extract aid="v4-70" at={13} label={t(L('1949 · 毛泽东怎样引用《宣言》？|1949 · How does Mao use the Manifesto?|1949年・毛沢東はどう『宣言』に言及したか'))}/>
 </>
}
