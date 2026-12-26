"""Open the offline edition from the cover and via a saved page in sandboxed, headless Edge."""
import json
import sys
from pathlib import Path
from hashlib import sha256
from playwright.sync_api import sync_playwright
out=Path('.cache/woodcut/cover')
out.mkdir(parents=True,exist_ok=True)
edition=Path('落笔之前·木刻版.html').resolve()
quick='shots' in sys.argv
sizes=[(1440,900),(390,844),(320,568),(568,320),(844,390),(768,1024),(1280,720)]
if not quick:sizes.extend([(360,740),(412,915),(932,430),(1024,768),(1024,1024),(850,800),(1920,1080),(1920,700),(1280,960),(320,480)])
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='msedge',headless=True,chromium_sandbox=True,
                         args=['--no-first-run','--disable-background-networking'])
    result=dict(html=sha256(edition.read_bytes()).hexdigest(),edge=b.version,sizes=[],flows=[],errors=[])
    errors=result['errors']
    def shot(p,s):
        p.screenshot(path=out/(s+'.png'),scale='css',animations='disabled')
    def assess(p,lang,size,suffix=''):
        w,h=size
        if (p.viewport_size['width'],p.viewport_size['height'])!=size:
            p.set_viewport_size({'width':w,'height':h})
        p.wait_for_function('s=>document.querySelector("#folio")?.lang.startsWith(s)',arg=lang)
        p.evaluate("document.fonts.ready")
        p.wait_for_timeout(125)
        shot(p,f'{lang}-{w}x{h}'+suffix)
        issues=p.evaluate("""()=>{
        const c=document.querySelector('.frontcover'),r=c.getBoundingClientRect()
        const problems=[]
        const img=getComputedStyle(document.querySelector('.cover-print')).backgroundImage
        if(!img.includes("data:image/webp")) problems.push('missing print')
        for (const el of [c,...c.querySelectorAll('button,h1,.cover-caption')]){
          const b=el.getBoundingClientRect()
          if(!b.width||b.x<r.x-1||b.right>r.right+1||b.bottom>r.bottom+1||b.top<r.top-1||el.scrollWidth>el.clientWidth+2||el.tagName==='BUTTON'&&b.height<41)problems.push([el.tagName,el.textContent.slice(0,30),b.width,b.height,el.scrollWidth,el.clientWidth])
          if(el.tagName==='BUTTON'&&document.elementFromPoint(b.x+b.width*.5,b.y+b.height*.5)?.closest('button')!==el)problems.push(['blocked',el.textContent])
        }
        return problems
        }""")
        if issues:errors.append([lang,w,h,suffix,issues])
        result['sizes'].append([lang,w,h,suffix])
    def scenario(lang):
        c=b.new_context(offline=True,is_mobile=True,has_touch=True,device_scale_factor=2,
                        reduced_motion='reduce',viewport={'width':390,'height':844})
        p=c.new_page()
        p.set_default_timeout(7800)
        p.on('pageerror',lambda e:errors.append(str(e)[:380]))
        p.on('requestfailed',lambda req:errors.append(req.url[:95]))
        p.on('request',lambda req:errors.append(req.url[:100]) if req.url.startswith(('http:','https:')) else None)
        p.goto(edition.as_uri()+'?lang='+lang)
        p.wait_for_selector('.frontcover')
        assert not p.locator('[data-cover="resume"]').count()
        for size in sizes:assess(p,lang,size)
        if quick:
            c.close()
            return
        p.set_viewport_size({'width':390,'height':844})
        def tap(selector):
            p.locator(selector).first.tap()
            p.wait_for_timeout(130)
        tap('[data-cover="edition"]')
        p.wait_for_selector('#desk .sources')
        p.go_back()
        p.wait_for_selector('.frontcover')
        tap('[data-cover="start"]')
        p.wait_for_selector('#film[data-scene="chair"]')
        tap('.brand')
        p.wait_for_selector('[data-cover="resume"]')
        tap('[data-cover="resume"]')
        p.wait_for_selector('#film[data-scene="chair"]')
        p.go_back()
        p.wait_for_selector('.frontcover')
        tap('[data-cover="library"]')
        p.wait_for_selector('#desk .work-list')
        assert p.locator('[data-work]').count()==159
        tap('[data-work="v3-08"]')
        p.wait_for_selector('#reader[data-article="v3-08"]')
        p.goto(edition.as_uri()+'?lang='+lang+'#read/v3-08/55')
        p.wait_for_selector('.located[data-block="55"]')
        tap('.brand')
        p.wait_for_selector('[data-cover="resume"]')
        for size in [(320,480),(320,568),(568,320),(390,844),(1280,720)]:
            assess(p,lang,size,'-resume')
        p.set_viewport_size({'width':320,'height':568})
        p.reload()
        p.wait_for_selector('[data-cover="resume"]')
        assert '56' in p.locator('.cover-resume small').inner_text()
        for lc in ['ja','zh','en',lang]:tap('.frontcover [data-idiom="'+lc+'"]')
        tap('[data-cover="resume"]')
        p.wait_for_selector('.located[data-block="55"]')
        p.go_back()
        p.wait_for_selector('.frontcover')
        p.set_viewport_size({'width':1440,'height':900})
        tap('[data-cover="library"]')
        p.wait_for_selector('#desk .library')
        assess(p,lang,(1440,900),'-library')
        tap('#desk .close')
        tap('[data-cover="start"]')
        p.wait_for_selector('#film[data-scene="chair"]')
        assert not p.url.endswith('#cover')
        result['flows'].append(lang)
        c.close()
    try:
        for lang in ('zh','en','ja'):
            scenario(lang)
            print('Checked',lang,len(result['sizes']),'layouts so far',len(errors),'issues',flush=True)
    except Exception as e:
        errors.append(str(e)[:400])
        for c in b.contexts:
            for p in c.pages:shot(p,'failure')
        raise
    finally:
        b.close()
        (out/('shots.json' if quick else 'report.json')).write_text(json.dumps(result,ensure_ascii=False,indent=1),encoding='utf8')
    assert not errors,errors[:5]
    assert result['html']==sha256(edition.read_bytes()).hexdigest()
