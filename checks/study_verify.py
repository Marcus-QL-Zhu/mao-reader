"""Exercise seven simulations and three document comparisons in the offline reader and return to each cited paragraph.
Only opens the project HTML and local index, in temporary sandboxed Edge contexts.
"""
from pathlib import Path
from hashlib import sha256
import json,sys,traceback
from folio import sync_playwright,uri
from mobile_woodcut import test_continuity,test_touch,wide_matrix,landscape,cases
from folio_verify import memory

out=Path('.cache/woodcut/studies')
out.mkdir(parents=True,exist_ok=True)
specs={
    'v1-08':('bonds',[15,2,1]),'v1-09':('v1-09',[17,7,9,12]),
    'v2-02':('lineup',[64,33,34]),'v2-07':('debt',[0,1,9,6]),
    'v3-17':('ox',[18,4,5]),'v3-25':('assembly',[284,132,129,130,131]),
    'v4-07':('rail',[12,2,0,4]),'v4-20':('v4-20',[2,12,11,4,7,9,17]),
    'v4-43':('proof',[13,5,12,11]),'v4-69':('v4-69',[6,1])
}
def study_test(browser,lang,width,height,full):
    mobile=width<1000
    label=f'{lang}-{width}x{height}'
    ctx=browser.new_context(offline=True,has_touch=mobile,is_mobile=mobile,device_scale_factor=2 if mobile else 1,
                      viewport={'width':width,'height':height},locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],
                      reduced_motion='no-preference' if width==390 else 'reduce')
    p=ctx.new_page()
    p.set_default_timeout(5500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)[:450]))
    p.on('requestfailed',lambda req:errors.append(req.url[:140]))
    p.on('request',lambda req:errors.append(req.url[:140]) if req.url.startswith(('http:','https:')) else None)
    def snap(k):
        p.screenshot(path=out/(label+'-'+k+'.png'),scale='css',animations='disabled')
    def hit(selector,index=0):
        target=p.locator(selector).nth(index)
        if mobile:target.tap()
        else:target.click()
        p.wait_for_timeout(85)
    def pick(name,i=0):
        hit(f'.study [data-option="{name}"]',i)
    def assert_space(part):
        p.wait_for_timeout(100)
        issues=p.evaluate("""()=>{
            const list=[]
            for(const n of document.querySelectorAll('#folio,#main,#reader,#pages,.bound,.front,.study,.study *:not(svg *),#desk,.library,.work-list,.work-list button')){
              const r=n.getBoundingClientRect()
              if(!r.width||!r.height||!n.clientWidth||getComputedStyle(n).position==='absolute')continue
              // The dashed remainder extends beyond the solid bar. The entire chart must still fit.
              const box=n.closest('.study,button,.work-list')
              if((box&&r.left<-3)||(box&&r.right>innerWidth+3)||n.scrollWidth>n.clientWidth+3){
                list.push([n.nodeName,n.getAttribute('class'),n.clientWidth,n.scrollWidth,r.left,r.right])
              }
              if(n.matches('.study button,.study input')&&r.height<41)list.push([n.outerHTML.slice(0,65),r.height])
            }
            return list.slice(0,6)
        }""")
        if issues:snap(part+'-overflow')
        assert not issues,(label,part,issues)
    def at_study(kind):
        wait=f'.study[open][data-study="{kind}"]'
        p.wait_for_selector(wait)
        p.evaluate("document.fonts.ready")
        p.wait_for_function("""sel=>{
            const h=document.querySelector(sel), pages=document.querySelector('#pages')
            if(!h || !pages)return false
            const dy=h.getBoundingClientRect().top-pages.getBoundingClientRect().top
            return dy>=-8 && dy<=38
        }""",arg=wait,timeout=2200)
        r=p.locator(wait).evaluate("n=>n.getBoundingClientRect().top-document.querySelector('#pages').getBoundingClientRect().top")
        if not -8<=r<=38:snap(kind+'-lost')
        assert -8<=r<=38,(label,kind,'unreachable heading',r)
    def library():
        hit('[data-tool="library"]')
        p.wait_for_selector('.only-activities')
        if p.locator('.only-activities').get_attribute('aria-pressed')!='true':hit('.only-activities')
        p.wait_for_selector('.result-count b')
        assert p.locator('[data-work]').count()==159
    def work(id):
        library()
        hit(f'[data-work="{id}"]')
        p.wait_for_selector(f'#reader[data-article="{id}"]')
    def action(k):
        if k=='bonds':
            hit('.allocation button',0)
            assert p.locator('[data-front=true]').count()==2
            pick('openbill')

        elif k=='lineup':
            pick('lineup',1)
            assert p.locator('.lineup-row').last.locator('[data-actor]').count()==2
        elif k=='debt':
            pick('debtrecord',1)
            start=p.locator('.document-stamp').inner_text()
            pick('county')
            fixed=p.locator('.document-stamp').inner_text()
            pick('debtrecord',2)
            assert len({start,fixed,p.locator('.document-stamp').inner_text()})==3
        elif k=='ox':
            pick('fieldone',1)
            pick('fieldtwo',1)
            assert p.locator('[data-ploughed=true]').count()==1
            pick('fieldtwo',2)
            assert p.locator('[data-ploughed=true]').count()==2
        elif k=='assembly':
            pick('assembly',1)
            assert p.locator('[data-seated=true]').count()==1
            pick('ballot',2)
        elif k=='rail':
            for i in ([0,1,2] if full else [2]):
                if i:pick('wagon',i)
                assert p.locator('.train-switch').get_attribute('aria-pressed')=='false'
                pick('departure')
                p.wait_for_selector('.train-print g[transform="translate(241 0)"]',state='attached')
            assert p.locator('[data-option=wagon]').last.get_attribute('aria-pressed')=='true'
        elif k=='proof':
            pick('restorefeb')
            pick('restorefour')
            assert p.locator('.tail-leaf').inner_text()=='Ⅴ'
            assert any(s in p.locator('.proof-strip mark').inner_text() for s in ('二月','2月','February'))

        else:raise ValueError(k)
    anchors=0
    try:
        p.goto(uri+'?lang='+lang+'&study=v1-08#read/v1-08/0')
        for id,(k,sources) in specs.items():
            if id!='v1-08':work(id)
            at_study(k)
            assert_space(k+'-before')
            if width in (320,390,1280):snap(k+'-start')
            if id in ('v1-09','v4-69','v4-20'):
                # A source comparison replaces the old buttons and accepts no decisions.
                assert not p.locator('.study button[aria-pressed],.study input,.study textarea').count()
                lines=p.locator('.study .print-entry')
                assert lines.count()>=2
                assert len(set(lines.all_inner_texts()))==lines.count()
                assert p.locator('.study .study-controls button').count()==1
                if id=='v4-20':
                    assert lines.count()==3
                    snap('wage')
                actual=p.locator('.study [data-source-line]').evaluate_all('els=>els.map(el=>Number(el.dataset.sourceLine))')
                assert actual==sources,(id,actual,sources)
                for n in sources:
                    selector=f'.study [data-source-line="{n}"]'
                    hit(selector)
                    p.wait_for_selector(f'[data-block="{n}"]'+('.located' if n else ''))
                    hit('[data-cross-return]')
                    p.wait_for_selector('.study[open]')
                    p.wait_for_timeout(120)
                    assert p.locator(selector).evaluate('e=>{const r=e.getBoundingClientRect(),q=document.querySelector("#pages").getBoundingClientRect();return r.top<q.bottom&&r.bottom>q.top}')
                    anchors+=1
                hit('.study-controls button')
                p.wait_for_selector('.study[open]',state='detached')
                continue
            before=p.locator('.study-result').inner_text()
            action(k)
            assert_space(k+'-after')
            after=p.locator('.study-result').inner_text()
            assert after!=before,(k,'no feedback')
            p.locator('.study-plate').evaluate("n=>n.scrollIntoView({block:'start'})")
            p.wait_for_timeout(130)
            snap(k)
            if k=='ox' and full:
                hit('[data-tool=map]')
                p.wait_for_selector('#desk')
                hit('#desk .close')
                p.wait_for_selector('#desk',state='detached')
                assert p.locator('.study-result').inner_text()==after
                assert memory(p)['decisions']['study-fieldtwo']==2
            assert p.locator('.study-sources button').count()==len(sources),(id,sources,p.locator('.study-sources button').count())
            for n in (sources if full else sources[:1]):
                hit(f'.study [data-source-line="{n}"]')
                p.wait_for_timeout(220)
                r=p.locator(f'[data-block="{n}"]').evaluate("s=>s.getBoundingClientRect().top-document.querySelector('#pages').getBoundingClientRect().top")
                assert -6<=r<40,(label,id,n,'target outside view',r,p.url)
                p.wait_for_selector('.book-foot [data-cross-return]')
                if n==sources[-1]:hit('.book-foot [data-cross-return]')
                else:p.go_back()
                p.wait_for_selector(f'.study[open][data-study="{k}"]')
                p.wait_for_function("""n=>{const r=document.querySelector('[data-source-line="'+n+'"]').getBoundingClientRect(),q=document.querySelector("#pages").getBoundingClientRect();return r.top<q.bottom&&r.bottom>q.top}""",arg=n)
                assert p.locator('.study-result').inner_text()==after
                anchors+=1
            hit('.study-controls button',0)
            assert p.locator('.study-result').inner_text()==before,k
            hit('.study-controls button',1)
            p.wait_for_selector('.study[open]',state='detached')
        library()
        snap('filter')
        assert_space('library')
        hit('[data-work="v2-33"]')
        p.wait_for_selector('#reading-plate[open]')
        if full:
            library()
            hit('.only-activities')
            assert p.locator('[data-work]').count()==159
            assert p.locator('.try-here').count()==159
            s=p.locator('[data-work="v4-20"] + .try-here em').text_content().split('　')[-1]
            p.fill('.library input',s)
            p.wait_for_function("()=>document.querySelectorAll('[data-work]').length===1")
            assert p.locator('[data-activity="v4-20"] mark').count() == 1
            hit('[data-work="v4-20"]')
            p.wait_for_selector('#reader[data-article="v4-20"]')
            assert not p.locator('.study[open]').count()
            hit('[data-tool="library"]')
            hit('[data-activity="v4-20"]')
            at_study('v4-20')
            assert p.locator('.study .print-entry').count()==3
            # The last search stays in the library on purpose.
            hit('[data-tool="library"]')
            p.wait_for_selector('.library input')
            assert p.locator('.library input').input_value()==s
            p.fill('.library input','')
            p.wait_for_function("()=>document.querySelectorAll('[data-work]').length===159")
            hit('[data-activity="v4-43"]')
            at_study('proof')
            if p.locator('[data-option=restorefour]').get_attribute('aria-pressed')!='true':
                pick('restorefour')
            p.wait_for_timeout(430)
            p.reload()
            p.wait_for_selector('.study')
            if not p.locator('.study[open]').count():hit('.study summary')
            assert p.locator('[data-option=restorefour]').get_attribute('aria-pressed')=='true'
        assert not errors,errors[:5]
        return dict(studies=len(specs),anchors=anchors)
    except Exception:
        if not p.is_closed():snap('failed')
        raise
    finally:ctx.close()

def index_test(browser,w,h):
    mobile=w<1000
    ctx=browser.new_context(offline=True,is_mobile=mobile,has_touch=mobile,device_scale_factor=2 if mobile else 1,
                            viewport={'width':w,'height':h},reduced_motion='reduce')
    p=ctx.new_page()
    p.set_default_timeout(5400)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)[:300]))
    try:
        def snap(state):
            p.screenshot(path=out/f'index-{w}-{state}.png',scale='css')
        def count(n):
            assert p.locator('article:visible').count()==n,(n,p.locator('article:visible').count())
            assert not p.evaluate("document.documentElement.scrollWidth>innerWidth+2")
        def press(s):
            if mobile:p.locator(s).tap()
            else:p.locator(s).click()
        p.goto(Path('review/history/index.html').resolve().as_uri())
        snap('start')
        count(159)
        press('.volume[data-vol="3"]')
        count(31)
        p.select_option('#state','study')
        count(17)
        press('#clear')
        for kind,number in [('print',48),('study',92),('scene',15),('sketch',4)]:
            p.select_option('#state',kind)
            count(number)
        press('#clear')
        p.select_option('#type','land')
        count(18)
        for i,language in [(1,"en"),(2,"ja"),(0,"zh-Hans")]:
            press(f'.ribbon nav .lang:nth-child({i+1})')
            p.wait_for_selector(f'html[lang="{language}"] #works')
            count(18)
            assert p.locator('#type').input_value()=='land'
            snap(language+'-land')
        press('#clear')
        p.fill('#q','One ox, two households')
        count(1)
        p.fill('#q','word-with-no-match-at-all')
        count(0)
        p.fill('#q','两家换工')
        count(1)
        snap('match')
        press('#v3-17 .idiom:last-child')
        p.wait_for_selector('.study[open][data-study=ox]')
        assert p.locator('#folio').get_attribute('lang').startswith('ja')
        p.go_back()
        p.wait_for_selector('#works')
        assert not errors,errors[:3]
        return '159 entries, filters, offline Japanese study'
    finally:ctx.close()

def return_test(browser,lang,w,h):
    """Reading further, following a source and coming back are different actions."""
    ctx=browser.new_context(offline=True,has_touch=True,is_mobile=True,device_scale_factor=2,
                            viewport={'width':w,'height':h},reduced_motion='reduce')
    p=ctx.new_page()
    p.set_default_timeout(3600)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda r:errors.append(r.url[:130]) if r.url.startswith(('http:','https:')) else None)
    def visit(hash,sel):
        p.goto(uri+f'?lang={lang}'+hash)
        p.wait_for_selector(sel)
        p.evaluate("document.fonts.ready")
        p.wait_for_timeout(240)
    def tap(sel):
        p.locator(sel).first.tap()
        p.wait_for_timeout(200)
    def snap(label):
        p.screenshot(path=out/f'{lang}-{w}-return-{label}.png',scale='css',animations='disabled')
    def length():return p.evaluate("history.length")
    def pos(selector):
        return p.locator(selector).first.evaluate("n=>n.getBoundingClientRect().top-n.closest('#pages').getBoundingClientRect().top")
    try:
        visit('#walk/salt/2','[data-pick="cooperative"]')
        tap('[data-pick="cooperative"] button:nth-of-type(3)')
        arrow='.frame-print .roll-more button'
        if p.is_visible(arrow):
            snap('before')
            initial=length()
            before=p.locator('.script-roll').evaluate('n=>n.scrollTop')
            tap(arrow)
            snap('after')
            if not p.is_visible('.script-roll') or length()!=initial:
                errors.append('scene down arrow navigated to '+p.url.split('#')[-1])
            elif not p.locator('.script-roll').evaluate('n=>n.scrollTop')>before:
                errors.append('scene failed to scroll')
        elif w==320:
            errors.append('missing scroll arrow')
        visit('#read/v4-04/0','.fold-handle')
        tap('.fold-handle')
        tap('.leaf-toggle')
        btn='.leaf:first-child .leaf-source'
        p.locator(btn).scroll_into_view_if_needed()
        p.wait_for_timeout(160)
        initial,prev=length(),pos(btn)
        tap(btn)
        if abs(pos('[data-block="0"]')-26)>6:errors.append('could not reach first paragraph')
        if length()==initial+1:
            p.go_back()
            p.wait_for_timeout(270)
            assert p.locator('.leaf:first-child .leaf-toggle').get_attribute('aria-expanded')=='true'
            assert abs(pos(btn)-prev)<8,(prev,pos(btn))
            snap('leaf')
            p.go_forward()
            p.wait_for_timeout(210)
            assert abs(pos('[data-block="0"]')-26)<6
        else:errors.append('no history entry from same-work fold to paragraph one')
        visit('&study=v4-07#read/v4-07/0','.study[open]')
        btn='[data-source-line="0"]'
        p.locator(btn).scroll_into_view_if_needed()
        p.wait_for_timeout(130)
        initial,prev=length(),pos(btn)
        tap(btn)
        if length()==initial+1:
            p.go_back()
            p.wait_for_timeout(300)
            assert abs(pos(btn)-prev)<8,(prev,pos(btn))
            snap('study')
        else:errors.append('no history entry from study to paragraph one')
        assert not errors,errors
        return 'scene scroll, same-hash Back/Forward, study to first paragraph'
    finally:ctx.close()

def paired_test(browser,lang,w,h):
    """Both leaves must be readable in a single scroll view on a phone."""
    narrow=w<1000
    ctx=browser.new_context(offline=True,has_touch=narrow,is_mobile=narrow,device_scale_factor=2 if narrow else 1,
        viewport={'width':w,'height':h},reduced_motion='reduce')
    p=ctx.new_page()
    p.set_default_timeout(5500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def tap(selector):
        hit=p.locator(selector).first
        if narrow:hit.tap()
        else:hit.click()
        p.wait_for_timeout(220)
    def visible(selector,edge):
        # A fold is restored in the second animation frame after reflow.
        # Check placement after two consecutive frames, including after a rotation.
        p.wait_for_function("""([sel,edge])=>{
            const node=document.querySelector(sel),pane=document.querySelector('#pages')
            if(!node || !pane)return false
            const y=node.getBoundingClientRect().top-pane.getBoundingClientRect().top
            return y>=-3 && y<=edge
        }""",arg=[selector,edge],timeout=2400)
        p.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))")
        y=p.locator(selector).first.evaluate("e=>e.getBoundingClientRect().top-document.querySelector('#pages').getBoundingClientRect().top")
        assert -3<=y<=edge,(selector,y,edge)
    def snap(part):
        p.screenshot(path=out/f'{lang}-{w}-fold-{part}.png',scale='css',animations='disabled')
    try:
        p.goto(uri+f'?lang={lang}#read/v4-04/0')
        p.wait_for_selector('.fold-handle')
        p.evaluate('document.fonts.ready')
        tap('.fold-handle')
        assert p.locator('.leaf').count()==2
        visible('.fold',40)
        leaf=p.locator('.leaf').first
        assert leaf.get_attribute('data-leaf')=='v4-04/0'
        snap('first')
        full=p.locator('[data-block="0"] .lang-block').first.text_content()
        def fits():
            return p.evaluate("""()=>[...document.querySelectorAll('.fold,.leaf,.leaf-head,.leaf-text,.fold button,.leaf-tools')].every(n=>{
                const r=n.getBoundingClientRect()
                if(!n.clientWidth)return true
                return n.scrollWidth<=n.clientWidth+2&&r.left>=-1&&r.right<=innerWidth+1&&
                    (!n.matches('.leaf-text')||n.scrollHeight<=n.clientHeight+2)&&
                    (!n.matches('button')||r.height>=44)
            })""")
        if narrow:
            assert p.locator('.leaf-toggle').count()==2
            assert fits()
            assert leaf.locator('.sentence:visible').count()==1
            tap('.leaf-other')
            visible('.leaf:last-child',35)
            tap('.leaf:last-child .leaf-other')
            visible('.leaf:first-child',35)
            tap('.leaf-toggle')
            visible('.leaf:first-child .sentence:nth-child(2)',h*.56)
            assert leaf.locator('.sentence:visible').count()>2
            assert fits()
            assert leaf.locator('.leaf-text').text_content()==full
            snap('full')
            tap('.leaf-toggle')
            visible('.leaf:first-child',40)
            assert leaf.locator('.sentence:visible').count()==1
            if w==390:
                p.set_viewport_size({'width':844,'height':390})
                p.wait_for_timeout(280)
                assert fits()
                assert p.locator('.leaf-other').count()==2
                p.set_viewport_size({'width':390,'height':844})
        else:
            assert p.locator('.leaf-toggle,.leaf-other').count()==0
            assert leaf.locator('.leaf-text').text_content()==full
            assert abs(p.locator('.leaf').nth(1).bounding_box()['y']-leaf.bounding_box()['y'])<=1
        tap('.leaf-tools button')
        visible('.fold',40)
        assert p.locator('.leaf').first.get_attribute('data-leaf')=='v4-03/1'
        tap('.leaf-source')
        p.wait_for_selector('#reader[data-article="v4-03"] [data-block="1"].located')
        p.go_back()
        p.wait_for_selector('#reader[data-article="v4-04"]')
        p.wait_for_timeout(270)
        assert p.is_visible('.leaf')
        assert p.locator('.leaf').first.get_attribute('data-leaf')=='v4-03/1'
        assert p.locator('.leaf-source').first.evaluate("""n=>{
            const pane=n.closest('#pages').getBoundingClientRect(),r=n.getBoundingClientRect()
            return r.bottom>=pane.top&&r.top<=pane.bottom
        }""")
        tap('.leaf-tools button:last-child')
        visible('.fold',80)
        assert not p.is_visible('.leaf')
        assert not errors,errors[:3]
        return '2 complete passages, swap, source and back'
    finally:ctx.close()

def editorial_test(browser,lang):
    """Check all five uncertain references and four local links against the printed Chinese notes."""
    ctx=browser.new_context(offline=True,has_touch=True,is_mobile=True,device_scale_factor=2,
        viewport={'width':320,'height':568},reduced_motion='reduce')
    p=ctx.new_page()
    p.set_default_timeout(5800)
    errors=[]
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    p.on('request',lambda req:errors.append(req.url[:145]) if req.url.startswith(('http:','https:')) else None)
    def start(work,n):
        p.goto(f'{uri}?lang={lang}#read/{work}/{n}')
        p.wait_for_selector(f'[data-block="{n}"]')
        p.evaluate("document.fonts.ready")
        p.wait_for_timeout(240)
        return p.locator(f'[data-block="{n}"]')
    def check_note(number,index):
        p.wait_for_function("""([number,index])=>{
            const line=document.querySelector('#desk .note-extract p')
            return line?.textContent.includes('〔'+number+'〕') &&
                document.querySelector('#desk .eyebrow')?.textContent.includes('§ '+(index+1))
        }""",arg=[number,index])
        assert p.locator('#desk .note-extract p').first.get_attribute('lang').startswith(lang)
        assert not p.locator('#desk .citation-check').count()
        p.locator('#desk .close').tap()
        p.wait_for_selector('#desk',state='detached')
    try:
        for work,n,entries in [
            ('v1-15',6,[(5,4,33,269),(8,6,35,269),(9,6,35,269)]),
            ('v2-23',90,[(35,34,176,311)]),('v2-23',95,[(36,34,176,312)])
        ]:
            row=start(work,n)
            markers=row.locator('.lang-block:first-child [data-match=missing]')
            assert markers.count()==len(entries)
            for i,(printed,num,index,page) in enumerate(entries):
                assert str(printed) in markers.nth(i).inner_text()
                markers.nth(i).tap()
                panel=p.locator('#desk .citation-check')
                target=panel.locator(f'[data-compare-note="{num}"]')
                target.wait_for()
                assert panel.locator('a').get_attribute('href').endswith(f'/page{page}.html')
                assert panel.evaluate('e=>e.scrollWidth<=e.clientWidth+2')
                assert panel.evaluate("""e=>{
                    const links=[...e.querySelectorAll('a,button')].map(a=>a.getBoundingClientRect())
                    return links.length===3&&links.every((r,i)=>r.height>=44&&(!i||r.top>=links[i-1].bottom-1))
                }""")
                if i==1:p.screenshot(path=out/f'{lang}-320-note.png',scale='css')
                target.tap()
                check_note(num,index)
        for work,n,num,index in [('v2-39',0,4,8),('v2-39',9,17,78),('v2-10',29,8,52),('v4-63',0,2,3)]:
            start(work,n).locator('.edition-detail button').tap()
            check_note(num,index)
        assert not errors,errors[:3]
        return '5 reference comparisons and 4 editorial links'
    finally:ctx.close()

def reference_test(browser,lang,w,h):
    """A nested reference, a duplicate note number, a section, and a multi-part note."""
    mobile=w<1000
    ctx=browser.new_context(offline=True,has_touch=mobile,is_mobile=mobile,
        device_scale_factor=2 if mobile else 1,viewport={'width':w,'height':h},reduced_motion='reduce')
    p=ctx.new_page()
    p.set_default_timeout(6500)
    errors=[]
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    p.on('request',lambda req:errors.append(req.url[:145]) if req.url.startswith(('http:','https:')) else None)
    def start(work,n):
        p.goto(f'{uri}?lang={lang}#read/{work}/{n}')
        row=p.locator(f'#reader[data-article="{work}"] [data-block="{n}"]')
        row.wait_for()
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(210)
        return row
    def hit(node):
        if mobile:node.tap()
        else:node.click()
        # SeeAlso anchors the source after ResizeObserver and two animation frames.
        # A fixed delay can expire before the first paint under concurrent mobile tests.
        p.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))")
    def snap(name):
        p.screenshot(path=out/f'{lang}-{w}-{name}.png',scale='css',animations='disabled')
    def compare(ref,host):
        # A desktop margin and the matching endnote can both be on screen.
        target=host.locator(f'[data-reference="{ref}"]:visible')
        head=target.locator(':scope > button')
        hit(head)
        assert head.get_attribute('aria-expanded')=='true'
        assert head.evaluate('e=>document.getElementById(e.getAttribute("aria-controls"))?.hidden===false')
        issues=target.evaluate("""n=>{
            const a=[n,...n.querySelectorAll('div,p,strong,button')]
            const pane=n.closest('.desk-body,#pages')
            const y=n.getBoundingClientRect().top-pane.getBoundingClientRect().top
            return [y,pane.clientHeight,a.filter(v=>v.clientWidth&&(v.clientWidth+2<v.scrollWidth||
                (v.nodeName==='BUTTON'&&v.getBoundingClientRect().height<43))).map(v=>v.outerHTML.slice(0,60))]
        }""")
        assert -4<=issues[0]<issues[1]-25 and not issues[2],(ref,issues)
        return target
    try:
        row=start('v4-24',9)
        if lang!='zh':
            # A single-language setting also applies to excerpts and notes.
            hit(row.locator('.foot-ref').first)
            assert not p.locator('#desk .note-extract p[lang^=zh]').count()
            only=compare('v3-18:35',p.locator('#desk'))
            assert only.locator('p').count()==1 and only.locator('p').first.get_attribute('lang').startswith(lang)
            hit(p.locator('#desk .close'))
            hit(p.locator('[data-settings]'))
            hit(p.locator('#desk .settings input[type=checkbox]').last)
            hit(p.locator('#desk .close'))
            assert p.locator('#reader').get_attribute('data-dual')=='true'
        hit(row.locator('.foot-ref').first)
        saved=p.locator('#pages').evaluate('e=>e.scrollTop')
        e=compare('v3-18:35',p.locator('#desk'))
        assert '一九四二年' in e.locator('p[lang^=zh]').first.text_content()
        assert '赣南会议' not in e.text_content()
        assert e.locator('p').count()==(1 if lang=='zh' else 2)
        snap('linked')
        hit(e.locator('.compare-actions button').last)
        assert e.locator(':scope > button').get_attribute('aria-expanded')=='false'
        assert abs(p.locator('#pages').evaluate('e=>e.scrollTop')-saved)<2
        hit(p.locator('#desk .close'))
        p.wait_for_selector('#desk',state='detached')
        assert p.locator('#reader').get_attribute('data-article')=='v4-24'
        row=start('v4-64',2)
        hit(row.locator('.foot-ref').first)
        parent=compare('v4-42:24',p.locator('#desk'))
        child=compare('v4-64:15',parent)
        assert '新政治协商会议筹备会' in child.locator('p[lang^=zh]').first.text_content()
        snap('nested')
        hit(child.locator('.compare-actions button').first)
        p.wait_for_selector('#reader[data-article="v4-64"] [data-block="15"].located')
        p.go_back()
        p.wait_for_selector('#reader[data-article="v4-64"] [data-block="2"].located')
        row=start('v1-15',49)
        assert row.locator('[data-reference]').count()==2
        sec=compare('v2-26:93',row)
        assert '旧三民主义' in sec.locator('[data-cited-line="93"][lang^=zh]').inner_text()
        assert sec.locator('[data-cited-line="94"]').first.is_visible()
        snap('section')
        hit(sec.locator(':scope > button'))
        assert sec.locator(':scope > button').get_attribute('aria-expanded')=='false'
        # The cited words are near the end of the original passage, after several screens.
        row=start('v3-18',156)
        head=p.locator('.book-head')
        link=row.locator('[data-reference="v2-09:131"] > button')
        link.scroll_into_view_if_needed()
        home=link.bounding_box()['y']
        exact=compare('v2-09:131',row)
        assert head.get_attribute('data-cited-work')=='v2-09' and head.get_attribute('data-cited-at')=='131',head.inner_text()
        assert exact.locator('mark').count()==(1 if lang=='zh' else 2)
        assert '基本的是游击战' in exact.locator('p[lang^=zh] mark').inner_text()
        assert exact.locator('p').first.inner_text().startswith('…')
        snap('quotation')
        hit(exact.locator('[data-expand-citation]'))
        assert exact.locator('mark').first.evaluate("""mark=>{
            const p=mark.closest('#pages').getBoundingClientRect(),r=mark.getBoundingClientRect()
            return r.top>=p.top-2&&r.top<=p.bottom-12
        }""")
        assert exact.locator('p[lang^=zh]').text_content()==p.evaluate("window.__BOOK__.texts['texts/zh2.json']['v2-09'][131][1]")
        assert head.get_attribute('data-cited-work')=='v2-09' and head.get_attribute('data-cited-at')=='131',head.inner_text()
        hit(head.locator('.back-to-reading'))
        assert exact.locator(':scope > button').get_attribute('aria-expanded')=='false'
        assert not head.get_attribute('data-cited-work')
        assert abs(link.bounding_box()['y']-home)<4,(home,link.bounding_box()['y'])
        row=start('v4-50',6)
        full=compare('v4-61:9',row)
        assert full.locator('[data-cited-line][lang^=zh]').count()==3
        choices=full.locator('[data-pact-at]')
        assert choices.count()==8
        assert choices.evaluate_all("""buttons=>buttons.every(b=>
          b.getBoundingClientRect().height>=44&&b.clientWidth+1>=b.scrollWidth)""")
        snap('pact')
        for part,first,last in [(1,12,15),(2,17,18),(3,20,21),(4,23,38),
                                (5,40,44),(6,46,47),(7,49,49),(8,51,56)]:
            hit(choices.nth(part-1))
            sheet=full.locator(f'[data-pact-choice="{part}"]')
            assert sheet.locator('[data-pact-clause]').count()==last-first+1
            assert sheet.locator('.pact-quote p[lang^=zh]').inner_text().startswith('（'+'一二三四五六七八'[part-1]+'）')
            assert sheet.locator(f'[data-pact-clause="{last}"] p[lang^=zh]').text_content()==p.evaluate(
                "i=>window.__BOOK__.texts['texts/zh4.json']['v4-61'][i][1]",last)
            assert sheet.evaluate("""n=>{
                const y=n.getBoundingClientRect().top, pane=n.closest('#pages,.desk-body').getBoundingClientRect()
                return y>=pane.top-3&&y<=pane.bottom-30&&n.scrollWidth<=n.clientWidth+2
            }"""),(part,sheet.bounding_box())
            if part==6:
                snap('pact-land')
                assert head.get_attribute('data-cited-work')=='v4-61' and head.get_attribute('data-cited-at')=='45',head.inner_text()
                mark=head.locator(':scope > div button').first
                hit(mark)
                assert mark.get_attribute('aria-pressed')=='true' and not row.locator('.number.marked').count()
                hit(head.locator('[data-pen]'))
                assert '§ 46' in p.locator('#desk .eyebrow').first.inner_text()
                assert p.locator('#desk .pact-sheet[data-pact-choice="6"]').is_visible()
                hit(p.locator('#desk .close'))
                hit(head.locator('[data-source]'))
                assert '§ 46' in p.locator('#desk .sources .item b').first.inner_text()
                hit(p.locator('#desk .close'))
                hit(mark)
                assert mark.get_attribute('aria-pressed')=='false' and not row.locator('.number.marked').count()
            hit(sheet.locator('.pact-line:last-child button').first)
            assert choices.nth(part-1).evaluate('e=>e===document.activeElement')
        hit(choices.last)
        assert full.locator('[data-cited-line][lang^=zh]').count()==3
        hit(full.locator('[data-expand-citation]'))
        assert full.locator('[data-cited-line][lang^=zh]').count()==48
        assert full.locator('[data-cited-line="56"][lang^=zh]').text_content()==p.evaluate("window.__BOOK__.texts['texts/zh4.json']['v4-61'][56][1]")
        hit(full.locator('.compare-actions button').last)
        assert full.locator(':scope > button').get_attribute('aria-expanded')=='false'
        assert full.locator(':scope > button').evaluate("""n=>{
            const box=n.closest('#pages').getBoundingClientRect(),r=n.getBoundingClientRect()
            return n===document.activeElement&&r.top>=box.top-4&&r.bottom<=box.bottom+4
        }"""),full.locator(':scope > button').bounding_box()
        assert not errors,errors[:3]
        row=start('v4-61',1)
        hit(row.locator('.foot-ref').first)
        panel=p.locator('#desk .pact')
        hit(panel.locator('[data-pact-at="50"]'))
        assert panel.locator('[data-pact-clause="56"]').count()==1
        hit(panel.locator('[data-locate-pact]'))
        p.wait_for_selector('#reader[data-article="v4-61"] [data-block="50"].located')
        p.go_back()
        p.wait_for_selector('#reader[data-article="v4-61"] [data-block="1"].located')
        assert not errors,errors[:3]
        return 'note languages, duplicate note, nested comparison, section, quotation, 48-part note, 8 articles and citation tools'
    except Exception:
        snap('references-failed')
        raise
    finally:ctx.close()

def contents_test(browser,lang,w,h):
    """Use real outline items where the book supplies no heading tags."""
    mobile=w<1000
    ctx=browser.new_context(offline=True,has_touch=mobile,is_mobile=mobile,
        device_scale_factor=2 if mobile else 1,viewport={'width':w,'height':h},reduced_motion='reduce')
    p=ctx.new_page()
    p.set_default_timeout(6500)
    errors=[]
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    p.on('request',lambda req:errors.append(req.url[:145]) if req.url.startswith(('http:','https:')) else None)
    def hit(node):
        if mobile:node.tap()
        else:node.click()
        p.wait_for_timeout(160)
    def snap(name):
        p.screenshot(path=out/f'{lang}-{w}-{name}.png',scale='css',animations='disabled')
    def start(work,n):
        p.goto(f'{uri}?lang={lang}#read/{work}/{n}')
        p.wait_for_selector(f'#reader[data-article="{work}"] [data-block="{n}"]')
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(310)
        hit(p.locator('.toc-btn'))
        o=p.locator('#desk .outline')
        o.wait_for()
        assert o.evaluate("""d=>[d,...d.querySelectorAll('button,input')].every(v=>v.clientWidth+2>=v.scrollWidth&&
              (!v.matches('button,input')||v.getBoundingClientRect().height>=43))"""),work
        return o
    def item(k):return p.locator(f'.outline [data-contents-at="{k}"]')
    def active():
        return int(p.locator('.outline [aria-current="location"]').get_attribute('data-contents-at'))
    def locate():
        hit(p.locator('.outline [data-locate]'))
        assert p.locator('.outline [aria-current="location"]').evaluate("""n=>{
            const v=n.closest('.desk-body').getBoundingClientRect(),r=n.getBoundingClientRect()
            return document.activeElement===n&&r.top<v.bottom&&r.bottom>v.top
        }""")
    try:
        o=start('v2-02',41)
        assert active()==37,active()
        assert '§ 38–45' in item(37).locator('em').inner_text()
        assert len([v for v in (3,9,19,25,31,35,37,45,47,48) if item(v).count()])==10
        snap('contents')
        locate()
        snap('where')
        hit(item(45))
        p.wait_for_selector('#desk',state='detached')
        p.wait_for_selector('[data-block="45"].located')
        p.go_back()
        p.wait_for_selector('[data-block="41"].located')
        o=start('v4-59',4)
        assert active()==4
        assert all(item(i).count()==1 for i in range(12))
        locate()
        snap('committee')
        o.locator('input[type=search]').fill('弹钢琴')
        p.wait_for_selector('.outline-where button:not([data-locate])')
        assert item(4).locator('mark').first.text_content()=='弹钢琴'
        hit(o.locator('.outline-where button'))
        assert o.locator('input[type=search]').input_value()==''
        assert active()==4
        o=start('v4-24',5)
        assert active()==4 and len(item(4).inner_text())>15
        o=start('v4-13',14)
        assert active()==12
        assert item(17).count()
        o=start('v3-18',87)
        assert active()==86,active()
        locate()
        assert item(89).count() and item(92).count()
        assert not errors,errors[:3]
        return 'ten points, 12 methods, search, numbered section, interview and appendix'
    except Exception:
        snap('outline-failed')
        raise
    finally:ctx.close()

def main(args):
    digest=sha256(Path('落笔之前·木刻版.html').read_bytes()).hexdigest()
    report={'html':digest,'runs':[],'errors':[]}
    def run(kind,fn,*params):
        try:
            info=fn(browser,*params)
            if kind=='layout':
                issues=info['alerts']+info['failures']
                assert not issues,issues[:5]
                info={k:info[k] for k in ('stops','buttons')}
            report['runs'].append([kind,*params,info])
            print('OK',kind,*params,info,flush=True)
        except Exception as e:
            trace=traceback.format_exc()
            print('FAIL',kind,params,trace[-630:],flush=True)
            report['errors'].append([kind,*params,str(e)[:820],trace[-1400:]])
        finally:
            for c in list(browser.contexts):c.close()
            (out/('test-'+('-'.join(args) or 'studies')+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='msedge',headless=True,chromium_sandbox=True,
                                   args=['--no-first-run','--disable-background-networking'])
        report['edge']=browser.version
        try:
            only=args[0] if len(args)==1 and args[0] in ('paired','notes','refs','contents','returns','index','cases') else None
            if only=='cases':
                for lang in ('en','ja','zh'):
                    run('study',study_test,lang,320,568,True)
            if only=='index':
                for w,h in [(320,568),(390,844),(1280,810)]:run('index',index_test,w,h)
            if not only or only=='returns':
                for lang in ('zh','en','ja'):
                    for w,h in [(320,568),(390,844)]:run('returns',return_test,lang,w,h)
            if not only or only=='contents':
                for case in [('zh',320,568),('en',320,568),('ja',320,568),('zh',390,844),('ja',740,360),('en',1280,810)]:
                    run('contents',contents_test,*case)
            if not only or only=='paired':
                for lang in ('zh','en','ja'):
                    for w,h in [(320,568),(390,844),(1280,810)]:run('paired',paired_test,lang,w,h)
            if not only or only=='notes':
                for lang in ('zh','en','ja'):run('notes',editorial_test,lang)
            if not only or only=='refs':
                for case in [('zh',320,568),('en',320,568),('ja',320,568),('zh',390,844),('ja',740,360),('en',1280,810)]:
                    run('refs',reference_test,*case)
            if only:
                assert sha256(Path('落笔之前·木刻版.html').read_bytes()).hexdigest()==digest
                assert not report['errors'],str(report['errors'][:1])
                return
            for w,h in [(320,568),(390,844),(1280,810)]:run('index',index_test,w,h)
            if 'quick' in args:
                for lang in ('en','ja','zh'):run('touch',test_touch,lang,320,568)
                run('layout',wide_matrix,'en',320,568,True)
            for lang in ('zh','en','ja'):
                if 'quick' in args and lang!='en':continue
                for w,h in ([(320,568)] if 'quick' in args else [(320,568),(390,844),(740,360),(1280,810)]):
                    run('study',study_test,lang,w,h,w in (320,390))
            if 'mobile' in args:
                for lang in ('zh','en','ja'):run('continuity',test_continuity,lang)
                for case in cases:run('touch',test_touch,*case)
                for case in cases+landscape:run('layout',wide_matrix,*case,True)
        finally:browser.close()
    assert sha256(Path('落笔之前·木刻版.html').read_bytes()).hexdigest()==digest,'Reader changed during test'
    assert not report['errors'],str(report['errors'][:1])
if __name__=='__main__':main(sys.argv[1:])
