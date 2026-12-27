"""Detect words split across lines in English labels, even when they don't overflow.
Run from the reader root. Uses offline Edge with an isolated temporary profile.
"""
from pathlib import Path
import sys, json, re
from hashlib import sha256
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
edition=root/"落笔之前·木刻版.html"
worklist=(root/'folio/web/guide/index.html').read_text('utf8')
items=re.findall(r'<article id="(v.-..)"[^>]+data-state="(\w+)".*?class="enter" href="[^"]*#([^"]+)"',worklist,re.S)
assert len(items)==159
inspect=r"""async selector=>{
 await document.fonts.ready
 const host=document.querySelector(selector)
 const out=[]
 for(const el of host.querySelectorAll('summary,button,h1,h2,h3,h4,.study-plate header,.study-plate label,.study-options strong,.period-tabs,.case-stamp,.print-entry b,.print-entry small,.register-row small,.occasion-title')){
  if(!el.getBoundingClientRect().width||el.closest('svg')||el.matches('.period-tabs'))continue
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  for(let a;(a=w.nextNode());){
   if(a.parentNode.closest('button,summary') && a.parentNode.closest('button,summary')!==el)continue
   const r=new Range()
   for(const match of a.data.matchAll(/[A-Za-z]{4,}/g)){
     r.setStart(a,match.index)
     r.setEnd(a,match.index+match[0].length)
     const rects=[...r.getClientRects()].filter(x=>x.height>0)
     if(rects.length>1 && rects.at(-1).y-rects[0].y>3)
       out.push([match[0],el.className||el.tagName,el.parentNode.className,el.clientWidth])
   }
  }
 }
 return out
}"""
def run(browser,width):
    ctx=browser.new_context(offline=True,viewport={"width":width,"height":750},has_touch=True,is_mobile=True,
       locale='en-US',device_scale_factor=2,reduced_motion='reduce')
    p=ctx.new_page()
    p.set_default_timeout(4600)
    findings=[]
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('requestfailed',lambda r:errors.append(r.url[:150]))
    p.goto(edition.as_uri()+'?lang=en#read/v1-01/0')
    p.wait_for_selector('#reader')
    for id,mode,url in items:
        p.evaluate('u=>location.hash=u',url)
        if mode=='scene':
            selector='#film[data-scene="'+url.split('/')[1]+'"]'
            p.wait_for_selector(selector)
            p.wait_for_timeout(58)
        else:
            selector='#reader[data-article="'+id+'"] '+('.sketch' if mode=='sketch' else '.study')
            p.wait_for_selector(selector+'>summary',state='attached')
            if not p.locator(selector+'[open]').count():
                p.locator('.sketch-link' if mode=='sketch' else selector+'>summary').evaluate('e=>e.click()')
            p.wait_for_selector(selector+'[open] .occasion-end')
        for bad in p.evaluate(inspect,selector):findings.append([id,*bad])
    ctx.close()
    return dict(width=width,count=len(items),findings=findings,errors=errors)
out=root/'.cache/woodcut/words'
out.mkdir(exist_ok=True,parents=True)
digest=sha256(edition.read_bytes()).hexdigest()
with sync_playwright() as pw:
    edge=pw.chromium.launch(channel='msedge',headless=True,chromium_sandbox=True,args=['--disable-background-networking','--no-first-run'])
    bad=0
    for w in [int(x) for x in sys.argv[1:] if x.isdigit()] or [320,360,390,430,568]:
        info=run(edge,w)
        info.update(html=digest,edge=edge.version)
        name=str(w)+'.json'
        (out/name).write_text(json.dumps(info,ensure_ascii=False,indent=1),'utf8')
        print(w,len(info['findings']),info['errors'][:2],info['findings'][:5],flush=True)
        bad+=len(info['errors'])+len(info['findings'])
    edge.close()
assert digest==sha256(edition.read_bytes()).hexdigest()
assert not bad,bad
