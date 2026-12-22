import {useBook,Sheet,SourceLink,versionNotice} from './common'
import {L,ui,sourceBook,type Ref} from './edition'
export function About({close}:{close:()=>void}){
 const {t}=useBook()
 return <Sheet onClose={close} title={t(ui.about)} wide>
  <div className="prose">
   <h3>{t(L('怎样读这本书|How to use this reader|読み方'))}</h3>
   <p>{t(L('可以先走进一个历史现场，也可以直接翻阅四卷。导读中的提问是编辑设计的情境。点击段落链接，回到原文，看看作者的观察、推断和主张分别是什么。|Start in a scene or open any of the four volumes. The questions are editorial exercises. Follow the passage links to separate what Mao reports, what he infers and what he urges readers to do.|場面から入っても、全四巻から直接読んでもかまいません。ガイドの問いは編集上の設定です。本文へのリンクから、著者の観察・推論・主張を読み分けてみてください。'))}</p>
   <h3>{t(L('底本与译文|Texts and translations|底本と訳文'))}</h3>
   <p>{t(L('中文底本来自项目所附《毛泽东选集》第一至四卷网页文本，共 159 篇，原始采集页面为求是网。文末的题解与注释可能写于文章成文以后。这里呈现的是选集所收文本，不能一概视为当年初刊或讲话的逐字记录。各篇末尾列出采集页。|The 159 Chinese texts come from the supplied digital collection of volumes I–IV, transcribed from Qiushi. Editorial notes may postdate the works. These are collected versions, which may differ from first printings or the words originally spoken. Each text links to its source pages.|中国語の底本は、提供された『毛沢東選集』第1～4巻の電子テキスト（求是網、全159篇）です。解題・注には後年の記述が含まれます。選集の本文は初出時の文章や発言の逐語録とは限りません。各篇末尾に収録元を示しました。'))}</p>
   <p>{t(ui.translation)} {t(L('本版自拟英日篇名，正文以本地 Qwen3 模型生成译稿，并对部分段落作了校订。专名、数字和历史用语仍可能有误。|The English and Japanese titles were prepared for this edition. Draft translations were generated locally with Qwen3, with selected passages edited. Names, numbers and historical terminology may contain errors.|英語・日本語の題名は本版独自のものです。本文はローカルのQwen3で翻訳し、一部を校訂しました。固有名詞・数字・歴史用語に誤りが残る可能性があります。'))}</p>
   <p>{t(L('前情、提问和词解由本版编写。底本中有少量注号重复、错排或缺失，可确认的注释按内容关联，仍有疑问的显示问号。译文与中文按段对应，核对引文请以中文和所列来源为准。|The introductions, questions and glossary are editorial. Some note numbers in the Chinese source repeat, diverge or are missing. Where possible, links follow the content. Uncertain links show a question mark. Translations are aligned by paragraph. Check quotations against the Chinese and the linked sources.|背景、問い、用語解説は本版の編集によるものです。底本には注番号の重複やずれ、欠落があります。判別できるものは内容で対応させ、不明なものには疑問符を付けました。訳文は段落単位で対応しています。引用の際は中国語の本文と出典をご確認ください。'))}</p>
   <h3>{t(L('画面、声音与历史地图|Art, sound and maps|挿絵・音・歴史地図'))}</h3>
   <p>{t(versionNotice)} {t(L('版画为 AI 创作。地图叠加不同时点的势力范围、据点和联系。色块只标示大致活动区域，不能用来判定村界、主权或整片乡村的实际控制者。海陆水系来自 Natural Earth，当时的河道与今日有别。|The illustrations are AI interpretations. The maps show selected centres, networks and approximate spheres of influence. Shading does not establish sovereignty or control of every village. Natural Earth provides a modern geographic reference. River courses have changed.|挿絵はAIによる創作です。地図は各時期の主要な拠点、つながりと勢力のおよその広がりを示します。色の範囲は主権や各村の支配を確定するものではありません。地形の参照は現代の Natural Earth で、河道は当時と異なります。'))}</p>
   <h3>{t(L('导读参考资料|Further sources|ガイドの参考資料'))}</h3>
   <div className="source-list">{(Object.keys(sourceBook) as Ref[]).map(x=><SourceLink key={x} source={x}/>)}</div>
   <p className="muted">Natural Earth 1:50m · Noto Serif SC / JP (SIL OFL 1.1) · React · Lucide · Three.js</p>
   <p>{t(L('笔记和进度不上传。打开外部史料链接需要联网。|Notes and progress stay on this device. External references require internet access.|ノートと進捗は送信されません。外部資料の閲覧には通信が必要です。'))}</p>
  </div>
 </Sheet>
}
