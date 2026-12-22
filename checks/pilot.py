"""Offline visual checks for the standalone Xiangtan pilot. Requires Playwright and Edge."""
from look import get_browser,sync_playwright,Path,sys
import json
path=Path('一张租帖·试读.html').resolve().as_uri()
out=Path('pilot/preview')
out.mkdir(parents=True,exist_ok=True)
def create(browser,w,h,lang):
    ctx=browser.new_context(locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],offline=True,viewport={'width':w,'height':h},device_scale_factor=1,reduced_motion='reduce')
    page=ctx.new_page()
    page.set_default_timeout(7500)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)[:220]))
    page.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
    page.on('requestfailed',lambda r:errors.append(r.url[:112]))
    page.goto(path+'?lang='+lang+'#1')
    page.evaluate("document.fonts.ready")
    if errors:print(errors)
    page.wait_for_selector('.opening')
    return ctx,page,errors
def save(page,prefix,stage):
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(180)
    size=page.evaluate("""() => Object.fromEntries(['.app','.well','.spine','.side-content'].map(q=>{let x=document.querySelector(q);return [q,[x.clientWidth,x.scrollWidth,x.clientHeight,x.scrollHeight,x.scrollTop]]}))""")
    print(stage, size)
    page.screenshot(path=out/(prefix+'-'+str(stage)+'.png'))
def tour(browser,lang,w,h):
    ctx,p,e=create(browser,w,h,lang)
    key=f'{lang}{w}'
    save(p,key,1)
    p.locator('.primary').click()
    save(p,key,2)
    p.locator('[data-use=share]').click()
    p.locator('.primary').click()
    save(p,key,3)
    p.locator('.alternates button').nth(1).click()
    save(p,key,'agreement')
    p.locator('.alternates button').last.click()
    p.locator('.primary').click()
    save(p,key,4)
    if not p.locator('.side').is_visible():
        p.locator('.mobile-bar .tabs button').first.click()
        save(p,key,'map')
    p.locator('.map-top .switch button').last.click()
    save(p,key,'national')
    print('errors',e)
    ctx.close()
if __name__=='__main__':
    with sync_playwright() as pw:
        b=get_browser(pw)
        try:
            if sys.argv[1]=='verify':
                from verify_pilot import run
                run(b,sys.argv[2:])
            else:tour(b,sys.argv[1],int(sys.argv[2]),int(sys.argv[3]))
        finally:b.close()
