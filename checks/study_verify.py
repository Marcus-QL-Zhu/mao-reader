"""Exercise the ten new in-book studies in the offline reader and return to each cited paragraph.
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
    'v1-08':('bonds',[2,1]),'v1-09':('tenants',[7,9,12]),
    'v2-02':('lineup',[33,34]),'v2-07':('debt',[1,9]),
    'v3-17':('ox',[4,5]),'v3-25':('assembly',[132,129,130,131]),
    'v4-07':('rail',[2,0,4]),'v4-20':('wage',[4,11]),
    'v4-43':('proof',[5,12,11]),'v4-69':('aid',[6,1])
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
              if((box&&r.left<-3)||(box&&r.right>innerWidth+3)||(!n.matches(".aid-row i")&&n.scrollWidth>n.clientWidth+3)){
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
        p.wait_for_timeout(240)
        r=p.locator(wait).evaluate("n=>n.getBoundingClientRect().top-document.querySelector('#pages').getBoundingClientRect().top")
        if not -8<=r<=38:snap(kind+'-lost')
        assert -8<=r<=38,(label,kind,'unreachable heading',r)
    def library():
        hit('[data-tool="library"]')
        p.wait_for_selector('.only-activities')
        if p.locator('.only-activities').get_attribute('aria-pressed')!='true':hit('.only-activities')
        p.wait_for_selector('.result-count b')
        assert p.locator('[data-work]').count()==16
    def work(id):
        library()
        hit(f'[data-work="{id}"]')
        p.wait_for_selector(f'#reader[data-article="{id}"]')
    def action(k):
        if k=='bonds':
            hit('.allocation button',0)
            assert p.locator('[data-front=true]').count()==2
            pick('openbill')
        elif k=='tenants':
            for x in (1,0,2):hit(f'[data-record="{x}"]')
            assert p.locator('.record[aria-expanded=true]').count()==3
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
        elif k=='wage':
            for i,n in ([(1,8),(2,5),(3,4),(4,2)] if full else [(4,2)]):
                pick('riceprice',i)
                assert str(n)+' / 10' in p.locator('.study-result b').inner_text()
        elif k=='proof':
            pick('restorefeb')
            pick('restorefour')
            assert p.locator('.tail-leaf').inner_text()=='Ⅴ'
            assert any(s in p.locator('.proof-strip mark').inner_text() for s in ('二月','2月','February'))
        elif k=='aid':
            pick('aidunit',1)
            pick('aidcheck')
            assert '5,914' in p.locator('.aid-row').last.inner_text()
            assert p.locator('.blanks li').count()==3
        else:raise ValueError(k)
    anchors=0
    try:
        p.goto(uri+'?lang='+lang+'&study=v1-08#read/v1-08/0')
        for id,(k,sources) in specs.items():
            if id!='v1-08':work(id)
            at_study(k)
            assert_space(k+'-before')
            if width in (320,390,1280):snap(k+'-start')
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
            assert p.locator('.study-sources button').count()==len(sources)
            for n in (sources if full else sources[:1]):
                hit(f'.study [data-source-line="{n}"]')
                p.wait_for_timeout(220)
                r=p.locator(f'[data-block="{n}"]').evaluate("s=>s.getBoundingClientRect().top-document.querySelector('#pages').getBoundingClientRect().top")
                assert -6<=r<40,(label,id,n,'target outside view',r,p.url)
                assert p.locator('.book-foot .return-study').is_visible()
                if n==sources[-1]:hit('.book-foot .return-study')
                else:hit(f'[data-block="{n}"] .study-back')
                at_study(k)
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
            assert p.locator('.try-here').count()==16
            s=p.locator('[data-work="v4-20"] + .try-here em').text_content().split('　')[-1]
            p.fill('.library input',s)
            p.wait_for_function("()=>document.querySelectorAll('[data-work]').length===1")
            hit('[data-work="v4-20"]')
            at_study('wage')
            pick('riceprice',3)
            p.wait_for_timeout(430)
            p.reload()
            p.wait_for_selector('.study')
            if not p.locator('.study[open]').count():hit('.study summary')
            assert '4 / 10' in p.locator('.study-result').inner_text()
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
        count(2)
        press('#clear')
        p.select_option('#state','ready')
        count(32)
        p.select_option('#state','plan')
        count(127)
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
