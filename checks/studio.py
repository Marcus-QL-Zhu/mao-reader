from look import *
with sync_playwright() as p:
 browser=get_browser(p)
 page=browser.new_page(viewport={'width':1180,'height':720},reduced_motion='reduce')
 page.on('pageerror',lambda e:print('error',str(e)[:350]))
 page.on('console',lambda m:print(m.type,m.text[:180]))
 page.goto(Path('.cache/studio.html').resolve().as_uri())
 page.wait_for_selector('canvas[data-rendered]',timeout=40000)
 for i,script in enumerate(['adjust(0)','demo.view(1);adjust(3)','demo.jump("union");demo.view(2);adjust(4)','demo.view(0);adjust(6)']):
  page.evaluate(script)
  page.wait_for_timeout(430)
  page.screenshot(path=out/f'studio{i}.png')
 browser.close()
