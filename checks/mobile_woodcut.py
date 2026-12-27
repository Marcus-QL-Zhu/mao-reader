"""Local, offline Playwright checks for the mobile woodcut reader.
Run from the project root with python -X utf8 checks/mobile_woodcut.py.
The shorter viewport after focusing a field simulates limited keyboard space.
Real-device IME composition and Safari are separate manual checks.
"""
from pathlib import Path
import json,sys
from folio import sync_playwright,uri
from folio_verify import wide_matrix

out=Path('.cache/woodcut/mobile')
out.mkdir(parents=True,exist_ok=True)
cases=[('zh',320,568),('en',320,568),('ja',320,568),('ja',360,740),('zh',390,844),('en',390,844),('ja',390,844),('en',430,932)]
landscape=[('zh',568,320),('en',568,320),('ja',568,320),('ja',740,360),('zh',844,390),('en',932,430)]
def snap(p,name):
    p.screenshot(path=out/(name+'.png'),scale='css',animations='disabled')

def tap(p,selector,index=0):
    p.locator(selector).nth(index).tap(timeout=3800)
    p.wait_for_timeout(120)

def swipe(client,p,selector,a,b,before_release=None):
    box=p.locator(selector).first.bounding_box()
    assert box,selector
    for i in range(13):
        t=i/12
        point={'x':round(box['x']+box['width']*(a[0]*(1-t)+b[0]*t)),
               'y':round(box['y']+box['height']*(a[1]*(1-t)+b[1]*t))}
        client.send('Input.dispatchTouchEvent',{'type':'touchStart' if not i else 'touchMove','touchPoints':[point]})
        p.wait_for_timeout(18)
    if before_release:before_release()
    client.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    p.wait_for_timeout(160)

def test_touch(browser,lang,w,h):
    label=f'{lang}-{w}x{h}'
    ctx=browser.new_context(offline=True,has_touch=True,is_mobile=True,device_scale_factor=2,
                            viewport={'width':w,'height':h},locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],
                            reduced_motion='no-preference')
    p=ctx.new_page()
    client=ctx.new_cdp_session(p)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)[:300]))
    p.on('requestfailed',lambda req:errors.append(req.url[:100]))
    p.set_default_timeout(5400)
    def mark(name,screenshot=True):
        p.wait_for_timeout(140)
        if screenshot:snap(p,label+'-'+name)
        # Exclude intended scrollers and ellipsized titles. All main controls must stay in reach.
        issues=p.evaluate("""()=>{
          const bad=[]
          const blurb=document.querySelector('#arrival'),credit=document.querySelector('#stage .made')
          if(blurb&&credit&&+getComputedStyle(blurb).opacity>0&&blurb.clientWidth){
            const a=blurb.getBoundingClientRect(),b=credit.getBoundingClientRect()
            if(a.bottom>b.top&&a.left<b.right)bad.push(['credit overlaps introduction',a.bottom-b.top])
          }
          for(const n of document.querySelectorAll('#folio,#mast,#workspace,#reader,#pages,.book-head,.book-foot,#desk,.desk-body,#film,.script-roll,.frame-print,.transport,.map-slot,.navtools,.stops,.forward,.script,.map-peek,.frame')){
            if(!n.clientWidth||!n.clientHeight)continue
            const r=n.getBoundingClientRect(), c=getComputedStyle(n)
            if(r.left< -1||r.right>innerWidth+1||n.scrollWidth>n.clientWidth+4||n.scrollHeight>n.clientHeight+5&&!['scroll','auto'].includes(c.overflowY))bad.push([n.id||n.className,n.clientWidth,n.scrollWidth,n.clientHeight,n.scrollHeight])
          }
          for(const x of document.querySelectorAll('#mast button,.book-head button,.book-foot button,.transport button,.frame-print button,.close,.mobile-lang')){
            const r=x.getBoundingClientRect()
            if(!r.width||!r.height||x.disabled)continue
            const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
            if(!hit||!x.contains(hit))bad.push([x.outerHTML.slice(0,72),'occluded',hit?.tagName])
          }
          return bad
        }""")
        assert not issues,(label,name,issues)
    def step(path,locator):
        p.evaluate("s=>location.hash=s",path)
        p.wait_for_selector(locator)
        p.evaluate("document.fonts.ready")
    def resize(width,height):
        p.set_viewport_size({'width':width,'height':height})
        p.wait_for_timeout(350)
    try:
        p.add_init_script("window.WebGL2RenderingContext=undefined")
        p.goto(uri+'#walk/chair/0')
        p.wait_for_selector('#film')
        p.evaluate("document.fonts.ready")
        assert p.evaluate("navigator.maxTouchPoints>0 && innerWidth==="+str(w))
        mark('cover')
        resize(h,w)
        mark('rotated-cover')
        resize(w,h)
        swipe(client,p,'#stage',(.24,.41),(.46,.41))
        p.wait_for_selector('.stop:nth-child(2)[aria-current]')
        tap(p,'#playBtn')
        assert p.evaluate('Number(document.querySelector("#seek").value)>320')
        for where in (.54,.868):
            swipe(client,p,'#seek',(.35,.5),(where,.5))
            assert p.evaluate("""()=>getComputedStyle(document.querySelector('#shutter')).visibility==='hidden'&&(+document.querySelector('#stage').dataset.phase!==3||!document.querySelector('#page').inert)""")
        tap(p,'.stop',3)
        p.wait_for_selector('#page:not([inert])')
        mark('paper')
        assert p.locator('#page .actions').evaluate('el=>el.clientWidth>=el.parentElement.clientWidth-1')
        assert p.locator('#quotation').evaluate("""q=>{
            const actions=q.parentNode.querySelector('.actions'),s=getComputedStyle(q)
            const room=actions.getBoundingClientRect().top-q.getBoundingClientRect().top-parseFloat(s.paddingTop)
            return room>=2*parseFloat(s.lineHeight)-1
        }"""),(label,'excerpt header hides the quotation')
        tap(p,'#page .red')
        p.wait_for_selector('#reader[data-article="v1-02"]')
        assert p.input_value('.book-foot input')=='75'
        mark('reading')
        before=p.evaluate("history.length")
        def preview():
            assert p.is_visible('.passage-preview')
            assert p.evaluate('history.length')==before
            snap(p,label+'-preview')
        swipe(client,p,'.book-foot input',(.4,.5),(.77,.5),preview)
        assert p.input_value('.book-foot input')!='75'
        assert p.evaluate('history.length')==before+1
        p.go_back()
        p.wait_for_function("document.querySelector('.book-foot input').value==='75'")
        tap(p,'[data-pen]')
        tap(p,'#desk textarea')
        p.fill('#desk textarea','一纸契约　The lease　小作契約')
        resize(w,max(260,int(h*.54)))
        p.wait_for_selector('.input-done')
        assert p.locator('#desk textarea').evaluate('e=>getComputedStyle(e).fontSize')=='16px'
        mark('keyboard')
        tap(p,'.input-done')
        resize(w,h)
        assert not p.is_visible('.input-done')
        tap(p,'#desk .close')
        assert '小作契約' in p.inner_text('[data-block="75"] .memo')
        tap(p,'[data-tool=library]')
        tap(p,'.fields input')
        resize(w,max(290,int(h*.53)))
        p.fill('.fields input','湖南')
        mark('search')
        tap(p,'.input-done')
        resize(w,h)
        p.fill('.fields input','')
        p.keyboard.press('Tab')
        tap(p,'[data-work="v1-02"]')
        assert p.input_value('.book-foot input')=='75'
        p.go_back()
        p.wait_for_selector('#film[data-scene="chair"]')
        p.wait_for_selector('#page:not([inert])')
        step('walk/hall/0','#film[data-scene="hall"] .frame')
        tap(p,'.expand-text')
        assert not p.is_visible('.panorama')
        tap(p,'.expand-text')
        step('walk/paper/2','.gather-head')
        assert p.locator('.gather').evaluate("el=>el.querySelector('.gather-head').getBoundingClientRect().top>=el.getBoundingClientRect().top-1")
        step('walk/school/1','.frame textarea')
        tap(p,'.frame textarea')
        resize(w,max(260,int(h*.53)))
        p.fill('.frame textarea','夜学　Night school　夜学')
        p.wait_for_selector('#folio[data-writing=scene]')
        assert not p.is_visible('.panorama')
        mark('scene-keyboard')
        tap(p,'.input-done')
        resize(w,h)
        assert '夜学' in p.input_value('.frame textarea')
        step('walk/salt/2','.frame[data-step="2"]')
        tap(p,'[data-pick="cooperative"] button',2)
        assert p.get_attribute('.frame','data-passage')=='41'
        mark('salt')
        assert p.locator('.arrange').evaluate('el=>el.getBoundingClientRect().top>=el.parentElement.getBoundingClientRect().top-1')
        r0=p.locator('.script-roll').evaluate('el=>el.clientHeight')
        tap(p,'.expand-text')
        assert p.locator('.script-roll').evaluate('el=>el.clientHeight')>r0+80
        mark('expanded')
        tap(p,'.expand-text')
        tap(p,'[data-tool=map]')
        assert p.input_value('.power-choice select')=='fund'
        assert p.get_attribute('.map-sheet','data-passage')=='41'
        tap(p,'.map-peek')
        p.wait_for_timeout(540)
        assert p.locator('.power-detail h3').evaluate('el=>el.getBoundingClientRect().top<innerHeight')
        mark('map-detail')
        tap(p,'.return-chart')
        p.wait_for_timeout(550)
        assert p.locator('.map-slot').evaluate('el=>el.getBoundingClientRect().top<innerHeight*.5')
        resize(h,w)
        mark('rotated-map')
        assert p.locator('.map-slot').evaluate("""chart=>{
            const scale=chart.querySelector('[data-scale]').getBoundingClientRect()
            const north=chart.querySelector('[data-north]').getBoundingClientRect()
            const body=chart.closest('.desk-body').getBoundingClientRect()
            const labels=[...chart.querySelectorAll('.chart-point')].map(n=>n.getBoundingClientRect())
            return north.top>=body.top-1&&scale.bottom<=body.bottom+1&&
                !labels.some(b=>b.top<scale.bottom&&b.left<scale.right&&b.bottom>scale.top&&b.right>scale.left)
        }"""),(label,'map edge or overlapping scale')
        p.go_back()
        p.wait_for_selector('#desk',state='detached')
        mark('rotated-scene')
        assert p.locator('[data-pick="cooperative"] button[aria-pressed=true]').evaluate("""b=>{
            const r=b.getBoundingClientRect(),pane=b.closest('.script-roll').getBoundingClientRect()
            return r.top>=pane.top-.6&&r.bottom<=pane.bottom+.6&&b.contains(document.elementFromPoint(r.right-4,r.top+r.height*.5))
        }"""),(label,'selected action hidden on rotation')
        tap(p,'.read-this')
        assert p.input_value('.book-foot input')=='41'
        mark('rotated-book')
        resize(1024,740)
        tap(p,'[data-tool=map]')
        p.wait_for_selector('#desk .map-sheet')
        resize(w,h)
        p.wait_for_function("()=>history.state?.woodcut==='map'",timeout=2600)
        assert p.is_visible('#desk .map-sheet')
        p.go_back()
        p.wait_for_selector('#desk',state='detached')
        assert p.input_value('.book-foot input')=='41'
        tap(p,'[data-tool=map]')
        p.wait_for_selector('#desk .map-sheet')
        p.wait_for_function("()=>history.state?.woodcut==='map'",timeout=2600)
        resize(1024,740)
        assert p.is_visible('#desk') and p.is_visible('#pages')
        # The browser removes the phone-only history entry asynchronously after rotation.
        p.wait_for_function('()=>!history.state?.woodcut',timeout=2600)
        assert p.is_visible('#desk') and p.is_visible('#pages')
        p.locator('#pages').evaluate("e=>e.scrollBy(0,1250)")
        p.wait_for_timeout(400)
        new=p.input_value('.book-foot input')
        assert new!='41'
        tap(p,'#desk .close')
        p.wait_for_timeout(260)
        assert p.input_value('.book-foot input')==new
        assert not errors,errors
        print('TOUCH',label,'swipe, scrub, keyboard space, reading, branch, map, rotation, back OK',flush=True)
    except Exception:
        snap(p,label+'-failure')
        print(label,p.url[-60:],errors,flush=True)
        raise
    finally:ctx.close()

def test_continuity(b,lang):
    ctx=b.new_context(offline=True,is_mobile=True,has_touch=True,device_scale_factor=2,
                      viewport={'width':390,'height':844},locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],reduced_motion='reduce')
    try:
        p=ctx.new_page()
        p.set_default_timeout(4500)
        p.goto(uri+'#read/v3-18/85')
        main='[data-block="85"] .lang-block:not(.parallel)'
        parallel='[data-block="85"] .parallel'
        def check(selector,value):
            p.wait_for_selector(selector)
            p.evaluate('document.fonts.ready')
            p.wait_for_timeout(280)
            f=p.locator(selector).evaluate("""e=>{
             const top=document.querySelector('#pages').getBoundingClientRect().top+26
             const r=e.getBoundingClientRect()
             return (top-r.top)/r.height
            }""")
            assert abs(f-value)<.015,(lang,selector,f,value)
        def move_to(selector,value):
            p.locator(selector).evaluate("""(e,v)=>{
             const s=document.querySelector('#pages'),top=s.getBoundingClientRect().top+26,r=e.getBoundingClientRect()
             s.scrollBy(0,r.top-top+r.height*v)
            }""",value)
            check(selector,value)
        p.wait_for_selector(main)
        p.evaluate('document.fonts.ready')
        move_to(main,.71)
        tap(p,'[data-settings]')
        tap(p,'.settings input',1)
        tap(p,'#desk .close')
        check(main,.71)
        p.reload()
        check(main,.71)
        move_to(parallel,.41)
        tap(p,'[data-tool="map"]')
        p.go_back()
        p.wait_for_selector('#desk',state='detached')
        check(parallel,.41)
        p.set_viewport_size({'width':844,'height':390})
        check(parallel,.41)
        p.set_viewport_size({'width':390,'height':844})
        check(parallel,.41)
        p.reload()
        check(parallel,.41)
        tap(p,'.book-foot [data-back]')
        p.wait_for_selector('#film')
        tap(p,'[data-tool="read"]')
        check(parallel,.41)
        tap(p,'.toc-btn')
        p.fill('.outline input[type=number]','1')
        tap(p,'.outline form button')
        p.wait_for_selector('[data-block="0"]')
        p.wait_for_timeout(450)
        start=p.locator('[data-block="0"]').evaluate("e=>e.getBoundingClientRect().top-document.querySelector('#pages').getBoundingClientRect().top")
        assert abs(start-26)<4,('§1 opens the introduction',start)
        tap(p,'.book-foot .first')
        assert p.locator('#pages').evaluate('el=>el.scrollTop<3')
        p.evaluate("location.hash='read/v1-02/75'")
        p.wait_for_selector('#reader[data-article="v1-02"]')
        tap(p,'[data-tool="map"]')
        p.go_back()
        p.wait_for_selector('#desk',state='detached')
        p.locator('#pages').evaluate('el=>el.scrollBy(0,2600)')
        p.wait_for_timeout(450)
        newer=p.input_value('.book-foot input')
        assert newer!='75'
        p.go_forward()
        p.wait_for_selector('.map-sheet[data-passage="75"]')
        assert not p.is_visible('#pages')
        p.go_back()
        p.wait_for_selector('#desk',state='detached')
        assert p.input_value('.book-foot input')==newer
        print('CONTINUITY',lang,'primary & translated text, reload, rotation, §1, scene, Back/Forward OK',flush=True)
    except Exception:
        snap(p,lang+'-continuity-failure')
        raise
    finally:ctx.close()

def main(args):
    from hashlib import sha256
    import traceback
    filters=[lang for lang in ('zh','en','ja') if lang in args]
    digest=sha256(Path('落笔之前·木刻版.html').read_bytes()).hexdigest()
    report={'html':digest,'runs':[],'errors':[]}
    def run(kind,fn,*params):
        label=[kind,*params]
        try:
            result=fn(b,*params)
            if kind=='layout':
                issues=result['alerts']+result['failures']
                assert not issues,issues[:6]
                label.append([result['stops'],result['buttons']])
            report['runs'].append(label)
        except Exception as err:
            report['errors'].append([label,str(err)[:360],traceback.format_exc()[-650:]])
            print('FAIL',label,traceback.format_exc()[-420:],flush=True)
        finally:
            for c in list(b.contexts):c.close()
            (out/('test-'+('-'.join(args) or 'all')+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel='msedge',headless=True,chromium_sandbox=True,
                             args=['--no-first-run','--disable-background-networking'])
        report['edge']=b.version
        try:
            if 'matrix' not in args and 'touch' not in args:
                for lang in filters or ['zh','en','ja']:run('continuity',test_continuity,lang)
            if 'depth' not in args and 'matrix' not in args:
                for lang,w,h in cases:
                    if not filters or lang in filters:run('touch',test_touch,lang,w,h)
            if 'depth' not in args and 'touch' not in args:
                for lang,w,h in cases+landscape:
                    if not filters or lang in filters:run('layout',wide_matrix,lang,w,h,True)
        finally:b.close()
    assert sha256(Path('落笔之前·木刻版.html').read_bytes()).hexdigest()==digest,'Reader changed during test'
    assert not report['errors'],str(report['errors'][:1])
if __name__=='__main__':main(sys.argv[1:])
