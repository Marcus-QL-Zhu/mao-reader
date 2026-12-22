"""Exercise the isolated art / material treatment from file://, without a network."""
from pathlib import Path
from look import get_browser,sync_playwright
import json,sys
out=Path('concept/proofs')
out.mkdir(exist_ok=True)
uri=Path('换肩·美术与技术提案.html').resolve().as_uri()
def load(browser,w,h,still=False,reduced=True):
    ctx=browser.new_context(offline=True,viewport={'width':w,'height':h},device_scale_factor=1,locale='zh-CN',reduced_motion='reduce' if reduced else 'no-preference')
    errors=[]
    page=ctx.new_page()
    page.on('pageerror',lambda msg:errors.append(str(msg)[:450]))
    page.on('console',lambda m:errors.append(m.text[:520]) if m.type=='error' else None)
    page.on('requestfailed',lambda r:errors.append(r.url[:126]))
    page.set_default_timeout(8000)
    if still:page.add_init_script("window.WebGL2RenderingContext=undefined;")
    page.goto(uri)
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(450)
    if errors:print(errors,flush=True)
    return ctx,page,errors
def shot(p,key):
    p.wait_for_timeout(240)
    p.screenshot(path=out/(key+'.png'))
def stats(p):
    return p.evaluate("""()=>{const ids=['html','#film','#stage','#page','.transport','.superline','.storyboard','.pipeline'];return Object.fromEntries(ids.map(i=>[i,document.querySelector(i)]).filter(([i,x])=>x.scrollWidth>x.clientWidth+2||i==='#page').map(([i,x])=>[i,[x.clientWidth,x.scrollWidth,x.clientHeight,x.scrollHeight]]))}""")
def seek(p,t):
    p.locator('#seek').evaluate("(x,v)=>{x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}))}",t)
def shots(browser,w,h):
    c,p,err=load(browser,w,h,reduced=False)
    print(w,'grid disabled',p.locator('#grid').is_disabled(),'canvas',p.locator('#cloth').get_attribute('width'),stats(p),flush=True)
    shot(p,f'{w}-0')
    seek(p,235)
    shot(p,f'{w}-1')
    if p.locator('#grid').is_enabled():
        p.locator('#grid').click()
        shot(p,f'{w}-mesh')
        p.locator('#grid').click()
    seek(p,820)
    shot(p,f'{w}-2')
    seek(p,1200)
    shot(p,f'{w}-3')
    p.locator('#languages button').nth(1).click()
    print(w,'en',stats(p),err,flush=True)
    shot(p,f'{w}-en')
    p.locator('.goBelow').click()
    p.wait_for_timeout(950)
    shot(p,f'{w}-method')
    p.locator('#system').evaluate("x=>x.scrollIntoView({behavior:'instant'})")
    shot(p,f'{w}-tech')
    c.close()
def cadence(browser):
    c,p,err=load(browser,1440,900,reduced=False)
    p.evaluate("""()=>{window.track=[];const slider=document.getElementById('seek'),cv=document.querySelector('#cloth')
        const frame=t=>{track.push([t,Number(slider.value),cv.width]);if(slider.value!=='1200')requestAnimationFrame(frame)};requestAnimationFrame(frame)}""")
    p.locator('#playBtn').click()
    p.wait_for_selector('#playBtn[aria-label=重放]',timeout=21000)
    result=p.evaluate("""()=>{const t=track.filter(([t,v],i,l)=>v>0&&i>0&&l[i-1][1]!==v)
        return {seconds:(t.at(-1)[0]-t[0][0])/1000,animatedCurtainFrames:t.filter(a=>a[1]<400).length,
        separatePhases:[0,150,375,620,816].map((q,i)=>t.filter(f=>f[1]>=q&&f[1]<[150,375,620,816,1200][i]).length),sizes:Array.from(new Set(t.map(a=>a[2]))),settled:track.at(-1)[2],beforeCut:t.find(a=>a[1]>569)[2],recovered:t.find(a=>a[1]>=481&&a[2]===864)?.[1]/100} }""")
    print(result,err)
    assert not err
    assert min(result['separatePhases'])>0 and result['settled']==864 and result['beforeCut']==864
    c.close()
def check(browser,mode):
    c,p,err=load(browser,1320,770,reduced=False)
    p.evaluate("""()=>{window.t0=performance.now();window.times=[];const frame=t=>{window.times.push([t-t0,Number(document.querySelector('#seek').value)]);if(window.times.length<1500)requestAnimationFrame(frame)};requestAnimationFrame(frame)}""")
    expected=json.loads(Path('public/texts/zh1.json').read_text(encoding='utf-8'))['v1-02'][75][1]
    assert p.locator('#grid').is_enabled()
    assert p.locator('#cloth').evaluate("e=>e.getContext('webgl2')!==null")
    p.locator('#sound').click()
    p.wait_for_selector('#sound[aria-pressed=true]')
    p.locator('#grid').click()
    assert p.locator('#gloss').is_visible()
    b=p.locator('#stage').bounding_box()
    x,y=b['width']*.535,b['y']+b['height']*.52
    def drag(end):
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(b['width']*end,y,steps=6)
        p.mouse.up()
    drag(.9)
    # In mesh-inspection mode the curtain holds the exact fold configuration on release.
    held=int(p.locator('#seek').input_value())
    assert 360<=held<=368,held
    p.wait_for_timeout(450)
    assert int(p.locator('#seek').input_value())==held
    print('Mesh drag held at',held,flush=True)
    p.locator('#grid').click()
    p.locator('.stop').first.click()
    p.wait_for_function("document.querySelector('#seek').value==='0'",timeout=5500)
    drag(.79)
    p.wait_for_function("document.querySelector('#seek').value==='450'",timeout=5500)
    p.locator('.stop').first.click()
    p.wait_for_function("document.querySelector('#seek').value==='0'",timeout=5500)
    drag(.956)
    p.wait_for_selector('#stage[data-phase="2"]',timeout=7500)
    p.wait_for_selector('#page:not([inert])',timeout=9000)
    p.wait_for_selector('#playBtn[aria-label=重放]')
    print('Animation frames',p.evaluate("""()=>{let s=times.filter(([t,p],i,a)=>p>0&&p<1200&&i>0&&a[i-1][1]!==p);return [s.length,s.slice(0,12),s.filter(e=>e[1]>0&&e[1]<450).length]}"""),flush=True)
    assert p.locator('#quotation').text_content()==expected
    assert p.locator('#page').evaluate("x=>getComputedStyle(x).userSelect")=='text'
    p.locator('[data-lang=en]').click()
    assert 'bearers’ wages' in p.locator('#quotation').text_content()
    p.locator('[data-lang=ja]').click()
    assert '駕籠かきの賃金' in p.locator('#quotation').text_content()
    p.locator('#sound').click()
    assert p.locator('#sound').get_attribute('aria-pressed')=='false'
    print('PASS live WebGL, grid, drag, auto-cut, full timeline, audio toggle, original & edited translations',flush=True)
    p.locator('.goBelow').click()
    p.wait_for_timeout(900)
    assert p.locator('#method').bounding_box()['y']<5
    for i in range(3):
        button=p.locator('.two').nth(i)
        button.click()
        assert button.get_attribute('aria-pressed')=='true'
        button.click()
        assert button.get_attribute('aria-pressed')=='false'
    p.locator('[data-cue=grid]').click()
    assert p.locator('#grid').get_attribute('aria-pressed')=='true'
    assert p.locator('#film').bounding_box()['y']==0
    assert not err,err
    c.close()
    print('PASS technical diagrams and jump to film',flush=True)
    for still in [False,True]:
        c,p,err=load(browser,390,844,still=still,reduced=True)
        assert p.locator('#grid').is_disabled()==still
        if still:assert p.locator('#fallback').is_visible()
        for w,h in [(320,640),(390,844),(430,830),(520,925),(640,360),(768,1024),(844,390),(900,600),(1024,768),(1280,800),(1920,1080)]:
            p.set_viewport_size({'width':w,'height':h})
            p.locator('.stop').nth(1).click()
            assert p.locator('#seek').input_value()=='450'
            p.locator('.stop').nth(3).click()
            p.wait_for_timeout(55)
            for k in ['zh','ja','en']:
                p.locator('[data-lang='+k+']').click()
                errors={j:v for j,v in stats(p).items() if j!='#stage' and v[0]+2<v[1]}
                assert not errors,(still,w,k,errors)
                p.locator('#page').evaluate('x=>x.scrollTop=x.scrollHeight')
                assert p.locator('#credit').bounding_box()['y']<p.locator('.transport').bounding_box()['y']
                p.locator('#page').evaluate('x=>x.scrollTop=0')
        assert not err,err
        print('PASS 11 layout sizes × 3 languages with reduced motion, fallback:',still,flush=True)
        c.close()
if __name__=='__main__':
    with sync_playwright() as pw:
        b=get_browser(pw)
        try:
            if len(sys.argv)>1 and sys.argv[1]=='cadence':cadence(b)
            elif len(sys.argv)>1 and sys.argv[1]=='verify':
                check(b,sys.argv[1])
            elif len(sys.argv)>1:
                shots(b,int(sys.argv[1]),int(sys.argv[2]))
            else:
                shots(b,1440,900)
                shots(b,390,844)
        finally:b.close()
