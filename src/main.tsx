import {createRoot} from 'react-dom/client'
import {useEffect,useState,useRef} from 'react'
import {Globe2,Menu,X,AudioLines} from 'lucide-react'
import {boot,route,tables,getUser,localKey,loadTranslation,locales,languages,trans,type Personal,type Lang} from './book'
import {ui,brand,collection,nav,storyOf,L} from './edition'
import {AppContext,Brand,IconBtn,Sheet} from './common'
import {sound} from './sound'
import {BackToBook} from './Margin'
import {arriveAt} from './wayback'
import {About} from './About'
import Home from './Home'
import Thread from './Thread'
import Village from './Village'
import Library from './Library'
import Reader from './Reader'
import Journal from './Journal'
import Scene from './Scene'
import Atlas from './Atlas'
import Dispatch from './Dispatch'
import Crossing from './Crossing'
import './base.css'
import './reader.css'
import './primer.css'
import './scene.css'
import './atlas.css'
import './dispatch.css'
import './journey.css'
import './table.css'
import './village.css'

function App(){
 const [user,put]=useState(getUser)
 const [r,visit]=useState(route)
 const [version,about]=useState(false), [menu,openMenu]=useState(false)
 const [languageMenu,showLanguage]=useState(false)
 const [audio,toggle]=useState(false),[notice,notify]=useState(''),[blocked,block]=useState(false)
 const [,update]=useState(0)
 const timer=useRef(0)
 const l=user.lang,t=trans(l)
 const toast=(s:string)=>{notify(s);clearTimeout(timer.current);timer.current=window.setTimeout(()=>notify(''),3100)}
 const set=(patch:Partial<Personal>)=>put(x=>({...x,...patch}))
 useEffect(()=>{
   const change=()=>{visit(route());arriveAt(location.hash.slice(1));showLanguage(false);openMenu(false);about(false);window.scrollTo(0,0)}
   const esc=(e:KeyboardEvent)=>{if(e.key==='Escape')openMenu(false)}
   window.addEventListener('hashchange',change);window.addEventListener('keydown',esc)
   history.scrollRestoration='manual'
   return ()=>{window.removeEventListener('hashchange',change);window.removeEventListener('keydown',esc)}
 },[])
 useEffect(()=>{try{localStorage.setItem(localKey,JSON.stringify(user))}catch{block(true)}},[user])
 const navId=r.page==='read'?'library':['scene','crossing','dispatch','thread','village'].includes(r.page)?'home':r.page
 useEffect(()=>{
   document.documentElement.lang=locales[l]
   const page=nav.find(([p])=>p===navId)?.[1]
   document.title=(page?t(page)+' · ':'')+t(brand)+' — '+t(collection)
   if(l!=='zh')void loadTranslation(l).then(()=>update(x=>x+1)).catch(()=>toast(t(L('参考译稿暂不可用，显示中文。|Draft unavailable. Showing Chinese.|訳文を読み込めません。中国語で表示します。'))))
 },[l,navId])
 const place=r.page==='village'?'hunan':r.page==='thread'?r.a==='mill'?'mill':r.a==='verdict'?'yanan':r.a==='base'?'practice':'hunan':r.page==='scene'?r.a:r.page==='read'?storyOf(r.a)?.id||'practice':r.page==='crossing'?'tokyo':user.home
 useEffect(()=>{
  if(audio)void sound.play(place).catch(()=>{toggle(false);toast(t(L('此设备无法播放声音|Audio unavailable|音声を再生できません')))})
  else sound.stop()
  return ()=>sound.stop()
 },[audio,place])
 const langSwitch=(lang:Lang)=>{
   const link=new URL(window.location.href)
   if(link.searchParams.has('lang')){link.searchParams.delete('lang');try{history.replaceState({},'',link)}catch{}}
   set({lang});openMenu(false);showLanguage(false)
 }
 const links=nav.map(([p,name])=><a key={p} href={'#'+p} aria-current={navId===p?'page':undefined} onClick={()=>openMenu(false)}>{t(name)}</a>)
 const langs=<div className="languages" aria-label="Language">{languages.map((lang,i)=><button type="button" key={lang} lang={locales[lang]} aria-pressed={lang===l} onClick={()=>langSwitch(lang)}>{['中文','EN','日本語'][i]}</button>)}</div>
 return <AppContext.Provider value={{user,t,set,toast,langSwitch,about:()=>about(true)}}>
   <header className="masthead"><div className="mast-content wrap">
    <Brand/>
    <nav className="mainnav">{links}</nav>
    <div className="tools">
     <IconBtn label={t(audio?ui.pause:ui.audio)} aria-pressed={audio} className={'sound '+(audio?'playing':'')} onClick={()=>toggle(!audio)}><AudioLines size={20}/></IconBtn>
     {langs}
     <IconBtn className="phone-language" label="中文 / English / 日本語" onClick={()=>showLanguage(!languageMenu)} aria-expanded={languageMenu}><Globe2 size={19}/></IconBtn>
     <IconBtn className="menu-btn" label={menu?t(ui.close):t(L('菜单|Menu|メニュー'))} aria-expanded={menu} onClick={()=>openMenu(!menu)}>{menu?<X/>:<Menu/>}</IconBtn>
    </div>
   </div>
   {menu&&<><div className="menu-bg" onClick={()=>openMenu(false)}/><nav className="phone-menu">{links}<button onClick={()=>{openMenu(false);about(true)}}>{t(ui.about)}</button><div><Globe2 size={17}/>{langs}</div></nav></>}
   </header>
   {blocked&&<div className="warning">{t(L('浏览器禁止存储，关闭前请导出手记。|Storage unavailable. Export notes before closing.|保存できません。閉じる前にノートを書き出してください。'))}</div>}
   <BackToBook/>
   {r.page==='library'?<Library/>:
    r.page==='read'&&Object.hasOwn(tables.cn,r.a)?<Reader key={r.a} id={r.a} start={r.b}/>:
    r.page==='journal'?<Journal/>:
    r.page==='atlas'?<Atlas mapId={r.a} pointId={r.b}/>:
    r.page==='village'?<Village/>:
    r.page==='thread'?<Thread key={r.a+r.b} chapter={r.a} variation={r.b}/>:
    r.page==='scene'?<Scene key={r.a+r.b} id={r.a} start={r.b}/>:
    r.page==='dispatch'?<Dispatch key={r.a} part={r.a}/>:r.page==='crossing'?<Crossing part={r.a}/>:<Home/>}
   {notice&&<div className="toast" role="status">{notice}</div>}
   {version&&<About close={()=>about(false)}/>}
   {languageMenu&&<Sheet title="中文 / English / 日本語" onClose={()=>showLanguage(false)}><div className="language-sheet">{langs}</div></Sheet>}
 </AppContext.Provider>
}
const root=createRoot(document.getElementById('root')!)
boot().then(async()=>{
 const lang=getUser().lang
 if(lang!=='zh')await loadTranslation(lang).catch(()=>{})
 if(window.__BOOK__)await Promise.all([loadTranslation('en'),loadTranslation('ja')])
 root.render(<App/>)
}).catch(()=>root.render(<div className="error-page"><h1>落笔之前 · Before the Ink</h1><p>请打开「落笔之前.html」，或从本地服务器访问阅读器。</p><p>Open the standalone file or use the local server.</p><p>単体版HTMLを開くか、ローカルサーバーをご利用ください。</p></div>))
