"""Touch the in-book cases in sandboxed offline Edge, follow their citations and return.
Run without flags for all four volumes. Optional flags: v1 v2 v3 v4 zh en ja short wide desktop.
"""
from pathlib import Path
import re
import sys
from hashlib import sha256
import json
from playwright.sync_api import sync_playwright
args=sys.argv[1:]
root=Path(__file__).resolve().parents[1]
edition=root/'落笔之前·木刻版.html'
out=root/'.cache/woodcut/period'/('-'.join(args) or 'phone')
out.mkdir(parents=True,exist_ok=True)
def stories(v):
    return re.findall(r"^\s*'(v\d-\d+)':\{", (root/f'folio/period/volume{v}.ts').read_text(encoding='utf8'),re.M)
selected=[v for v in range(1,5) if 'v'+str(v) in args] or [1,2,3,4]
ids=[k for v in selected for k in stories(v)]
langs=[lc for lc in ('zh','en','ja') if lc in args] or ['zh','en','ja']
mobile='desktop' not in args
standard='wide' not in args and mobile
fast='short' in args
report={'html':sha256(edition.read_bytes()).hexdigest(),'cases':[], 'errors':[]}
assert len(ids)==len(set(ids))>0
if not args:assert len(ids)==127
errors=report['errors']
def verify(browser,lang):
    size=(320,568) if standard else (568,320) if mobile else (1280,810)
    ctx=browser.new_context(offline=True,is_mobile=mobile,has_touch=mobile,
          device_scale_factor=2 if mobile else 1,reduced_motion='reduce',
          viewport={'width':size[0],'height':size[1]},locale={'zh':'zh-CN','en':'en','ja':'ja-JP'}[lang])
    p=ctx.new_page()
    p.set_default_timeout(5900)
    p.on('pageerror',lambda e:errors.append(str(e)[:350]))
    p.on('requestfailed',lambda r:errors.append(r.url[:120]))
    p.on('request',lambda r:errors.append(r.url[:100]) if r.url.startswith(('http:','https:')) else None)
    def hit(el):
        if isinstance(el,str):el=p.locator(el)
        if mobile:el.tap()
        else:el.click()
        p.wait_for_timeout(52)
    def snap(name):
        p.screenshot(path=out/f'{lang}-{work}-{name}.png',scale='css',animations='disabled')
    def settle():
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(160)
    def check(phase):
        bad=p.evaluate("""()=>{
          const out=[]
          const pane=document.querySelector('#pages').getBoundingClientRect()
          const overflow=(el,r)=>r.left<pane.left-2||r.right>pane.right+2||(el.clientWidth&&el.scrollWidth>el.clientWidth+3)
          for(const el of document.querySelectorAll('.study,.study *:not(svg *),.book-foot,.book-foot button,.book-head')){
            const r=el.getBoundingClientRect()
            if(el.matches('.period .study-plate')&&['absolute','fixed'].includes(getComputedStyle(el).position))out.push([el.className,'out of flow'])
            if(!r.width||!r.height||el.closest('svg')||getComputedStyle(el).position==='absolute')continue
            if(overflow(el,r)||(el.matches('.study button')&&r.height<40.9))
             out.push([el.className,el.textContent.slice(0,48),el.clientWidth,el.scrollWidth,r.left,r.right,r.height])
          }
          for(const svg of document.querySelectorAll('.period svg[viewBox]')){
            const box=svg.getBoundingClientRect()
            for(const label of svg.querySelectorAll('text')){
              const r=label.getBoundingClientRect()
              if(!r.height||!r.width)continue
              if(r.left<box.left-1||r.right>box.right+1||r.top<box.top-1||r.bottom>box.bottom+1)
                out.push(['clipped SVG label',label.textContent,r.left-box.left,r.top-box.top,box.right-r.right,box.bottom-r.bottom])
            }
          }
          return out.slice(0,6)
        }""")
        if bad:
            errors.append([work,lang,phase,bad])
            snap(phase+'-layout')
    def start():
        if p.url.startswith('file:'):
            p.evaluate("id=>{location.hash='read/'+id+'/0'}",work)
        else:p.goto(edition.as_uri()+'?lang='+lang+'#read/'+work+'/0')
        p.wait_for_selector(f'#reader[data-article="{work}"]')
        p.wait_for_selector('.study[data-study="'+work+'"]>summary')
        if p.locator('.study:not([open])').count():hit('.study>summary')
        p.wait_for_selector('.study[open] .period')
        settle()
    def align():
        p.locator('.period .study-plate').first.evaluate('el=>el.scrollIntoView({block:"start"})')
        p.wait_for_timeout(55)
    def snapshot():
        return p.locator('.period').evaluate("""el=>JSON.stringify([el.innerText,...Array.from(el.querySelectorAll('button,input')).map(b=>[b.getAttribute('aria-pressed'),b.getAttribute('aria-expanded'),b.value])])""")
    def play():
        before=snapshot()
        kind=p.locator('.period').get_attribute('data-board')
        count=0
        def tryone(s):
            nonlocal count
            target=p.locator('.period '+s)
            if not target.count():return
            element=target.last
            if not element.is_visible() or element.is_disabled():return
            hit(element)
            count+=1
        if kind=='sorting':
            # Place an item in a plausible but wrong file, then file every slip.
            for item in range(p.locator('.sorting [data-dial="0"]').count()):
                tryone(f'[data-dial="0"][data-to="{item}"]')
                for desk in range(p.locator('.sorting [data-file]').count()):
                    tryone(f'[data-file="{desk}"]')
                    if not p.locator('.sorting [data-file]').count():break
                assert not p.locator('.sorting [data-file]').count(),(work,item,'no matching file')
            assert p.locator('.period .study-result').count()
        elif kind in ('deeds','register'):
            # Each leaf needs its own working answer and a closed key when edited.
            tryone('[data-dial="1"][data-to="1"]')
            tryone('[data-reveal="2"]')
            tryone('[data-dial="1"][data-to="2"]')
            assert p.locator('.period [data-reveal="2"]').get_attribute('aria-expanded')=='false'
            tryone('[data-dial="0"][data-to="1"]')
            assert p.locator('.period [data-dial="1"][data-to="0"]').get_attribute('aria-pressed')=='true'
            tryone('[data-dial="1"][data-to="1"]')
            tryone('[data-dial="0"][data-to="0"]')
            assert p.locator('.period [data-dial="1"][data-to="2"]').get_attribute('aria-pressed')=='true'
            tryone('[data-reveal="2"]')
        elif kind=='underlines':
            tryone('[data-dial="1"][aria-pressed="false"]')
            tryone('[data-reveal="2"]')
            tryone('[data-dial="0"][aria-pressed="false"]')
        elif kind=='peach':
            tryone('[data-dial="0"][data-to="2"]')
            tryone('[data-reveal="1"]')
            tryone('[data-dial="2"][data-to="2"]')
        elif kind=='scale':
            tryone('[data-dial="2"][data-to="1"]')
            tryone('[data-reveal="0"]')
            tryone('[data-reveal="1"]')
        else:
            for j in range(4):
                tryone(f'[data-dial="{j}"][aria-pressed="false"]')
            for j in [0,1,2,3]:
                tryone(f'[data-toggle="{j}"]')
            if kind=='returning':
                tryone('[data-dial="1"][data-to="2"]')
            if kind=='dateline' and work=='v3-31':
                tryone('[data-dial="0"][data-to="3"]')
                assert p.locator('.period [data-dial="1"][data-to="2"]').get_attribute('aria-pressed')=='true'
            for j in range(4):
                tryone(f'[data-reveal="{j}"]')
        assert count and before!=snapshot(),(work,kind,'no visible effect')
        check('played')
        if standard and not fast:
            align()
            snap('plate')
        return count,kind
    def refs():
        old=snapshot()
        anchors=p.locator('.study [data-source-line]').evaluate_all("els=>els.map(e=>[e.getAttribute('data-source-line'),e.getAttribute('data-cross-study')])")
        assert len(anchors)>0
        if fast or not standard:
            anchors=anchors[-1:]
        for key,cross in anchors:
            s=f'.study [data-source-line="{key}"]'
            hit(s)
            if cross:
                p.wait_for_selector(f'#reader[data-article="{cross}"]')
                p.wait_for_selector('[data-cross-return]')
                hit('[data-cross-return]')
            else:
                target=f'[data-block="{key}"]'
                if int(key)>0:target+='.located'
                p.wait_for_selector(target)
                p.wait_for_timeout(110)
                loc=p.locator(target).evaluate("""el=>{const a=el.getBoundingClientRect(),b=document.querySelector('#pages').getBoundingClientRect()
                    return [a.top-b.top,a.bottom-b.top,b.height]}""")
                assert loc[0]<loc[2] and loc[1]>0,(work,key,loc)
                p.go_back()
            p.wait_for_selector(f'#reader[data-article="{work}"] details.study[open]')
            # The open sheet mounts before its two-frame link restoration.
            # Observe the focused citation itself, including on same-hash Back.
            p.wait_for_function("""selector=>{
                const link=document.querySelector(selector)
                if(!link || document.activeElement!==link) return false
                const b=link.getBoundingClientRect(), pane=link.closest('#pages').getBoundingClientRect()
                return b.bottom>pane.top && b.top<pane.bottom
            }""",arg=s,timeout=2200)
            assert snapshot()==old,(work,key,'work lost')
            r=p.locator(s).evaluate("""n=>{const b=n.getBoundingClientRect(),p=document.querySelector('#pages').getBoundingClientRect()
             return [b.top-p.top,b.bottom-p.top,p.height]}""")
            assert r[1]>0 and r[0]<r[2],(work,key,'citation outside scroll pane',r)
        return len(anchors)
    try:
        for num,work in enumerate(ids):
            try:
                start()
                check('opened')
                original=snapshot()
                n,kind=play()
                total=refs()
                hit('.study-controls button:first-child')
                p.wait_for_timeout(100)
                assert original==snapshot(),('reset',work)
                report['cases'].append(dict(id=work,lang=lang,width=size[0],height=size[1],board=kind,actions=n,sources=total))
            except Exception as exc:
                detail=[work,lang,str(exc)[:600]]
                errors.append(detail)
                print('FAIL',detail,flush=True)
                snap('fail')
                if len(errors)>14:break
                p.goto('about:blank')
            finally:
                (out/'report.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf8')
            if num%10==9 or num+1==len(ids):print(lang,num+1,'/',len(ids),'cases,',len(errors),'issues',flush=True)
    finally:
        ctx.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='msedge',headless=True,chromium_sandbox=True,
                        args=['--no-first-run','--disable-background-networking'])
    report['edge']=b.version
    try:
        for lang in langs:verify(b,lang)
    finally:
        b.close()
assert report['html']==sha256(edition.read_bytes()).hexdigest(),'edition changed during check'
assert not errors,errors[:3]
assert len(report['cases'])==len(ids)*len(langs)
print(len(report['cases']),'completed,',sum(r['actions'] for r in report['cases']),'controls,',sum(r['sources'] for r in report['cases']),'returns')
