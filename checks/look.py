"""Screenshot local app states at desktop or phone widths. No outbound requests."""
from pathlib import Path
import sys, os, json
from playwright.sync_api import sync_playwright
out=Path('checks/screens')
out.mkdir(parents=True,exist_ok=True)
def get_browser(p):
    return p.chromium.launch(channel='msedge', headless=True,args=['--no-first-run','--disable-background-networking','--disable-features=Translate,EdgeShoppingAssistant','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
def fileurl():
    return Path('落笔之前.html').resolve().as_uri()
if __name__=='__main__':
    args=[arg for arg in sys.argv[1:] if arg!='--paired']
    paired='--paired' in sys.argv[1:]
    lang=args[0] if args else 'zh'
    w,h=map(int,(args[1] if len(args)>1 else '1440x900').split('x'))
    urls=args[2:] or ['home','scene/hunan','scene/hunan/1','atlas','library','read/v1-02']
    with sync_playwright() as p:
        browser=get_browser(p)
        ctx=browser.new_context(viewport={'width':w,'height':h},locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],reduced_motion='reduce',device_scale_factor=1)
        page=ctx.new_page()
        page.on('pageerror',lambda e:print('PAGEERROR',str(e)[:250]))
        page.on('console',lambda m:print('CONSOLE',m.text[:200]) if m.type=='error' else None)
        page.on('requestfailed',lambda r:print('FAIL',r.url[:130]))
        page.set_default_timeout(15000)
        for path in urls:
            print(lang,w,path,flush=True)
            page.goto(fileurl()+'?lang='+lang+'#'+path)
            page.wait_for_selector('main',timeout=15000)
            if paired and path.startswith('read/'):
                pair=page.locator('.read-actions button').nth(3)
                if pair.get_attribute('aria-pressed')!='true':pair.click()
                page.wait_for_selector('.reader.paired .text-row .para:nth-of-type(2)')
            page.evaluate('document.fonts.ready')
            page.evaluate('Promise.all([...document.images].map(img=>img.decode().catch(()=>{})))')
            page.wait_for_timeout(600 if 'atlas' not in path else 1500)
            print(page.evaluate('''()=>[document.title,document.body.scrollWidth,document.body.scrollHeight,document.documentElement.lang,document.fonts.status,[...document.images].map(e=>e.naturalWidth),document.querySelector('main').innerText.slice(0,85)]'''))
            suffix='_pair' if paired else ''
            page.screenshot(path=out/f'{lang}_{w}_{path.replace("/","_")}{suffix}.png')
        browser.close()
