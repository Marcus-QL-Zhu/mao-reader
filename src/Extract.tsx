import{useState,useEffect,useRef}from'react'
import{BookOpen,ChevronRight,ChevronLeft,Bookmark,BookmarkCheck}from'lucide-react'
import{type Text,passage,tables,locales,find,go,issued,linkKey}from'./book'
import{L,ui}from'./edition'
import{Sheet,useBook}from'./common'
import{beforeReading}from'./wayback'
import{includedNote}from'./references'
const anchors:Record<string,RegExp>={
 'v1-02/1':/一月四日|1月4日|January 4|4 January|一月四日/i,
 'v1-02/3':/激增|急増|二百万|2 million|two million|2,000,000|200万/i,
 'v1-02/14':/高帽|高い帽|dunce|tall (?:hats|caps)|paper hat/i,
 'v1-02/19':/吴佩孚|呉佩孚|Wu Pei/i,
 'v1-02/21':/百分之七十|70|七割/i,
 'v1-02/39':/到了十月|十月に|十月以|October|10月|十月を/i,
 'v1-02/41':/卡借|lending|lend|貸し|融資/i,
 'v1-02/43':/亩捐|畝捐|levy|taxes|taxation|徴税/i,
 'v1-02/52':/联合会议|joint|合同会議|連合会議/i,
 'v1-02/53':/湘乡的承|湘郷|Xiangxiang/i,
 'v1-02/56':/白果|Baiguo/i,
 'v1-02/62':/唐生智|Tang Sheng/i,
 'v1-02/83':/自己粮食不够吃|阻谷出境|enough (?:grain|rice)|holding back|insufficient|自分で|食べる米|穀物の搬出|食糧が|食べる穀物|買わ/i,
 'v1-02/90':/教材|教科書|teaching materials|textbooks/i,
 'v1-02/92':/卡借|借贷所|lend|貸付|貸し/i,
 'v1-02/94':/斗谷一工|穀物一斗|one dou of grain/i,
 'v1-17/18':/能动|practice|実践/i,'v2-05/25':/俘虏|prisoner|捕虜/i,
 'v2-09/1':/快一年|year|一年/i,'v2-09/3':/徐州|Xuzhou/i,'v2-09/4':/台儿庄|台児荘|Tai.erzhuang/i,
 'v3-08/7':/语言|言葉|言語|language/i,'v4-06/0':/四十三天|43|四十三日|forty-three/i,
 'v4-65/7':/试过|tried|試み|試した/i
}
export function excerpt(aid:string,at:number,raw:string,l:string,phrase?:string){
 const needle=phrase&&raw.includes(phrase)?phrase:raw.match(anchors[aid+'/'+at]||/^./)?.[0]||''
 const center=raw.indexOf(needle)
 if(aid==='v2-05'&&at===25){
   const policy=phrase&&/不加侮辱|neither humiliate|侮辱も/.test(phrase)
   const a=policy?raw.search(/我们仍然把被俘|We shall continue to treat captured|捕虜となった日本兵/):0
   const b=raw.search(policy?/有些不愿回去|Those who do not wish|帰ることを望まない者/:/我们的这种政策|We shall stand by|われわれはこの方針/)
   if(a>=0&&b>a)return {start:raw.slice(0,a),focus:raw.slice(a,b).trimEnd(),end:raw.slice(a+raw.slice(a,b).trimEnd().length)}
 }
 const en=l==='en',span=en?285:128
 if(raw.length<=span&&center===0&&!phrase)return {start:'',focus:raw,end:''}
 const stops=en?/[.!?][”’"]?\s/g:/[。！？]/g
 const breaks=[0,...Array.from(raw.matchAll(stops)).map(m=>(m.index||0)+m[0].length),raw.length]
 let a=breaks.reduce((x,k)=>k<=center?k:x,0)
 let b=breaks.find(k=>k>center+needle.length)??raw.length
 if(b-a>span){
  a=Math.max(a,center-Math.round(span*.38));b=Math.min(b,a+span)
  if(en){const s=raw.lastIndexOf(' ',a);if(s>=0)a=s+1;const d=raw.indexOf(' ',b);if(d>0)b=d}
 }
 if(b-a<span*.39)b=Math.min(raw.length,breaks.find(k=>k>=b+span*.2&&k<a+span)??b)
 if(aid==='v1-02'&&at===94&&!phrase){
   const pivot=raw.search(/地主不修时|地主が直さないと|If the landlords refuse/i)
   if(pivot>=0){a=pivot;b=raw.length}
 }
 return {start:raw.slice(0,a),focus:raw.slice(a,b),end:raw.slice(b)}
}
export function readHere(aid:string,at:number){
 const from=location.hash.slice(1)||'home'
 const back=from.startsWith('read/')?'library':from
 if(!from.startsWith('read/'))beforeReading(from,aid,at)
 go('read/'+aid+'/'+at+'/'+back)
}
export function Extract({aid,at,compact=false,label,phrase,context}:{aid:string;at:number;compact?:boolean;label?:string;phrase?:Text;context?:string}){
 const {t,user,set}=useBook()
 const [opened,show]=useState(false)
 const [n,browse]=useState(at),a=find(aid)!
 const loc=user.lang
 const scroller=useRef<HTMLDivElement>(null)
 useEffect(()=>{
    if(!opened)return
    let live=true
    const adjust=()=>{
     const el=scroller.current,mark=el?.querySelector('mark')
     if(live&&el)el.scrollTop=mark?mark.offsetTop-42:0
    }
    const frame=requestAnimationFrame(adjust)
    document.fonts?.ready.then(adjust)
    return ()=>{live=false;cancelAnimationFrame(frame)}
 },[opened,n,loc,at])
 const raw=passage(aid,at,loc),x=excerpt(aid,at,raw,loc,phrase&&t(phrase))
 const render=(l:typeof loc)=>{
   const r=passage(aid,n,l),z=excerpt(aid,n,r,l,n===at&&phrase?phrase[['zh','en','ja'].indexOf(l)]:undefined)
   return <p lang={locales[l]} className="extract-body">{n!==at?r:<>{z.start}<mark>{z.focus}</mark>{z.end}</>}</p>
 }
 const key=linkKey(aid,n),mark=user.marks[key]
 const flag=()=>set({marks:{...user.marks,[key]:{id:aid,line:n,when:Date.now(),favorite:!mark?.favorite,note:mark?.note||''}}})
 const kind=tables.cn[aid]?.[at]?.[0]
 const role=includedNote(aid,at)>=0?L('编注〔1〕|Note 1|原注〔1〕'):kind==='note'?L('编注|Note|注釈'):L('选集|Text|選集')
 return <>
  <button type="button" className={'extract-btn '+(compact?'compact':'')} data-extract={aid+'/'+at} onClick={()=>{browse(at);show(true)}}>
   <span><BookOpen size={15}/><strong>{label||t(role)}</strong> <span className="extract-name">{t(a.titles)}</span> <b>¶ {at+1}</b><ChevronRight size={16}/></span>
   {!compact&&<q>{x.start?'…':''}{x.focus}{x.end?'…':''}</q>}
  </button>
  {opened&&<Sheet wide extra="extract-sheet" onClose={()=>show(false)} title={t(a.titles)}>
   <div className="extract-top"><span>{issued(a.date,loc)}　·　¶ {n+1} / {tables.cn[aid].length}</span><button className="text-btn" onClick={flag}>{mark?.favorite?<BookmarkCheck size={16}/>:<Bookmark size={16}/>}{t(mark?.favorite?ui.unmark:ui.mark)}</button></div>
   {context&&<div className="extract-context">{context}</div>}
   {loc!=='zh'&&<p className="soft">{t(ui.translation)}</p>}
   <div key={n} className="extract-scroll" tabIndex={0} ref={scroller}>
    {render(loc)}{loc!=='zh'&&render('zh')}
   </div>
   <div className="extract-foot">
    <button disabled={!n} className="text-btn" onClick={()=>browse(n-1)}><ChevronLeft size={16}/>{t(L('上段|Previous|前の段落'))}</button>
    <button className="primary" onClick={()=>readHere(aid,n)}>{t(L('带着问题读全文|Open in context|本文へ'))}<ChevronRight size={15}/></button>
    <button disabled={n===tables.cn[aid].length-1} className="text-btn" onClick={()=>browse(n+1)}>{t(L('下段|Next|次の段落'))}<ChevronRight size={16}/></button>
   </div>
   <button className="text-btn" onClick={()=>show(false)}>← {t(L('回到刚才的地方|Return to this moment|元の場面に戻る'))}</button>
  </Sheet>}
 </>
}
