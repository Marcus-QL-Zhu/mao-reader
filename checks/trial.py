"""Run reproducible household journeys against the built portable edition."""
from look import *
import re
log=[]
def trial(browser,lang,w,h,cap,mode):
    ctx=browser.new_context(viewport={'width':w,'height':h},locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],reduced_motion='reduce',device_scale_factor=1)
    if mode=='fallback':
        ctx.add_init_script("""const old=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes('webgl')?null:old.call(this,type,...args)}""")
    page=ctx.new_page()
    page.on('pageerror',lambda e:log.append(str(e)))
    page.on('request',lambda req:log.append(req.url[:120]) if req.url.startswith(('http:','https:')) else None)
    page.set_default_timeout(17000)
    def shot(k):
        page.wait_for_timeout(160)
        if cap:
            page.evaluate('Promise.all([...document.images].map(img=>img.decode().catch(()=>{})))')
            page.screenshot(path=out/f'{lang}_{w}_trial_{k}.png')
        dims=page.evaluate('[document.documentElement.scrollWidth,window.innerWidth]')
        if dims[0]>dims[1]:log.append([k,dims])
    def click(x):
        page.locator(x).first.click()
    def send(place,job,n=0):
        click(f'[data-go="{place}"]')
        if place=='union':
            for k in ['stall','pier']:
                click(f'[data-hear="{k}"]')
        click(f'[data-job="{job}"]')
        if n:
            el=page.locator('.job-confirm input')
            el.focus()
            el.press('Home')
            for i in range(n-1):el.press('ArrowRight')
        if job in ['buy','survey']:shot(job)
        click('[data-act]')
    def stored():return page.evaluate("JSON.parse(localStorage['before-the-ink.v1']).stories.hunan.day")
    page.goto(fileurl()+'?lang='+lang+'#village')
    page.wait_for_selector('[data-role]')
    page.evaluate('document.fonts.ready')
    shot('entry')
    click('[data-role="0"]')
    page.wait_for_selector('.v-canvas')
    page.wait_for_timeout(1300 if mode!='fallback' else 400)
    shot('world')
    if mode=='walk':
        assert page.locator('canvas').count()
        for i in (1,2,0):
            click(f'[data-view="{i}"]')
            page.wait_for_timeout(300)
            shot(f'camera{i}')
        click('[data-place="pier"]')
        page.wait_for_selector('.v-sheet')
        click('[data-dismiss]')
        page.wait_for_selector('dialog',state='detached')
        click('[data-flat]')
    assert page.locator('.v-canvas.flat').count()
    shot('flat')
    send('stall','buy',5)
    send('pier','ship')
    send('union','survey')
    page.wait_for_selector('.v-noon')
    shot('noon')
    assert page.locator('.picked').count()
    click('[data-dismiss]')
    send('field','earn')
    send('hall','supper')
    send('yard','share')
    page.wait_for_selector('.v-end')
    shot('end')
    print('first',lang,w,page.locator('.balance').inner_text().replace('\n',' '),flush=True)
    assert stored()['moves'][0]['n']==5 and '31/30' in page.locator('.balance').inner_text()
    page.reload()
    page.wait_for_selector('.v-end')
    assert len(stored()['moves'])==6
    click('[data-switch]')
    page.wait_for_selector('.v-canvas')
    if mode=='walk':
        page.wait_for_selector('[data-flat]')
        click('[data-flat]')
    send('pier','ship')
    send('hall','teach')
    send('union','stay')
    click('[data-dismiss]')
    send('school','bill')
    send('stall','sell',6)
    send('yard','share')
    page.wait_for_selector('.balances.vs')
    shot('vs')
    assert len(stored()['previous'])==1 and stored()['family']==1
    click('[data-dusk]')
    page.wait_for_selector('.chapter-pond .memory-slip')
    print('second',page.locator('.memory-slip').inner_text(),flush=True)
    assert not log,log
    ctx.close()
if __name__=='__main__':
    with sync_playwright() as p:
        browser=get_browser(p)
        for i in sys.argv[1:] or ['zh:1440x900:walk','en:390x844:fallback','ja:412x890:walk']:
            lang,d,mode=i.split(':')
            w,h=map(int,d.split('x'))
            try:
                trial(browser,lang,w,h,True,mode)
            except Exception:
                p0=browser.contexts[-1].pages[0]
                print(log,p0.url,p0.locator('body').inner_text()[-320:],flush=True)
                p0.screenshot(path=out/'trial-failure.png')
                raise
        browser.close()
