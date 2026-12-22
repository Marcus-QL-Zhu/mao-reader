"""Walk the frozen local reader from a clean, offline Edge context."""
import json, sys
from pathlib import Path
from look import get_browser,sync_playwright
from audio import instrument

out=Path('.cache/inst-review').resolve()
with sync_playwright() as playwright:
    browser=get_browser(playwright)
    try:
        lang=sys.argv[1] if len(sys.argv)>1 else 'zh'
        w,h=map(int,sys.argv[2].split('x')) if len(sys.argv)>2 else (1366,768)
        context=browser.new_context(viewport={'width':w,'height':h},locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],reduced_motion='reduce',device_scale_factor=1)
        context.set_offline(True)
        context.add_init_script(instrument)
        page=context.new_page()
        page.on('pageerror',lambda e:print('PAGEERROR',str(e)[:250]))
        page.on('request',lambda r:print('REQUEST',r.url[:130]) if r.url.startswith(('http:','https:')) else None)
        page.set_default_timeout(5000)
        page.goto((out/'reader.html').as_uri()+'?lang='+lang+'#thread/mill', timeout=25000)
        page.wait_for_selector('main',timeout=16000)
        page.evaluate('document.fonts.ready')
        seq=0
        def snap(screenshot=True):
            global seq
            seq+=1
            page.wait_for_timeout(250)
            title=page.url.split('#')[-1]
            label=f'{lang}_{w}_{seq:02d}_'+title.replace('/','-')
            body=page.locator('body').inner_text()
            buttons=page.evaluate("""()=>Array.from(document.querySelectorAll('button,a,input,select')).filter(e=>e.getClientRects().length).map((e,i)=>[i,e.tagName,e.innerText.trim().slice(0,65),e.getAttribute('aria-label')||e.title||'',e.className||'',e.disabled||false])""")
            (out/f'{label}.txt').write_text(body+'\n'+json.dumps(buttons,ensure_ascii=False),encoding='utf8')
            if screenshot:page.screenshot(path=out/f'{label}.png')
            print(label,flush=True)
            print(body,flush=True)
            print(buttons,flush=True)
        def button(idx):
            return page.locator('button:visible,a:visible,input:visible,select:visible').nth(idx)
        snap()
        for line in sys.stdin:
            if line.strip()=='quit':break
            try:
                for step in line.strip().split(' | '):
                    if step.startswith('r:'):
                        val=page.locator('input[type=range]:visible').last
                        val.focus()
                        val.press('Home')
                        for i in range(int(step[2:])-1):val.press('ArrowRight')
                    elif step.startswith('wait:'):page.wait_for_timeout(int(step[5:]))
                    elif step=='pic':snap()
                    elif step=='text':snap(False)
                    elif step=='audio':print(page.evaluate('()=>[taps.length,taps.at(-1)?.context.state,testAudio()]'))
                    elif step=='back':page.go_back()
                    elif step=='up':page.keyboard.press('PageUp')
                    elif step=='down':page.keyboard.press('PageDown')
                    elif step.isnumeric():button(int(step)).click()
                    elif step.startswith('css:'):page.locator(step[4:]).first.click()
                    else:page.get_by_text(step,exact=True).first.click()
                    page.wait_for_timeout(220)
                print('ready',flush=True)
            except Exception as exc:print('ERROR',str(exc)[:500],flush=True)
    finally:browser.close()
