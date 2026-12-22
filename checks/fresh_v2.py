from pathlib import Path
from playwright.sync_api import sync_playwright
import re, sys
out=Path(__file__).resolve().parent.parent/'.cache'/'fresh-reader-v2'
target=(out/'落笔之前.html').as_uri()
p=sync_playwright().start()
browser=p.chromium.launch(channel='msedge',headless=True,args=['--disable-background-networking','--disable-sync'])
def create():
    context=browser.new_context(offline=True,locale='zh-CN',viewport={'width':1366,'height':850},service_workers='block')
    context.route(re.compile('^https?://'),lambda route:route.abort())
    page=context.new_page()
    page.set_default_timeout(1400)
    page.on('pageerror',lambda e:print('JS ERROR',e))
    page.goto(target)
    page.wait_for_timeout(140)
    return page
page=create()
def body():return page.locator('body').inner_text()
def save(t):
    page.screenshot(path=out/(t+'.png'))
    (out/(t+'.txt')).write_text(page.url.split('.html')[-1]+'\n'+body(),encoding='utf-8')
def act(s):
    global page
    try:
        if s.startswith('#'):save(s[1:]);return
        elif s.startswith('='):print(page.url.split('.html')[-1],body()[slice(*[int(v) if v else None for v in s[1:].split(':')])]);return
        elif s.startswith('!'):print(page.locator('body').aria_snapshot()[:int(s[1:] or 1700)]);return
        elif s.startswith('@'):page.mouse.click(*map(int,s[1:].split(',')))
        elif s.startswith('~'):page.mouse.wheel(0,int(s[1:]))
        elif s.startswith('^'):page.keyboard.press(s[1:])
        elif s.startswith('+'):page.keyboard.insert_text(s[1:])
        elif s.startswith('%'):page.get_by_role('textbox').last.fill(s[1:])
        elif s.startswith('$'):page.set_viewport_size(dict(zip(('width','height'),map(int,s[1:].split('x')))))
        elif s.startswith('/'):page.goto(target+'#'+s[1:])
        elif s.startswith('~'):page.mouse.wheel(0,int(s[1:]))
        elif s.startswith('wait'):page.wait_for_timeout(int(s[4:] or 500))
        elif s=='new':page=create()
        elif s=='home':page.goto(target)
        elif s=='back':page.go_back()
        elif s=='reload':page.reload()
        else:
            n=-1
            if s[0].isdigit() and s[1]==':':n=int(s[0]);s=s[2:]
            if s.startswith('>'):elem=page.get_by_role('button',name=s[1:],exact=True)
            elif s.startswith('?'):elem=page.get_by_text(s[1:],exact=False)
            else:elem=page.get_by_text(s,exact=True)
            elem.nth(n).click()
        page.wait_for_timeout(180)
    except Exception as e:
        print('FAILED',s,str(e)[:300],body()[:680]);return False
def run(line):
    for step in line.split('|'):
        if step and act(step)==False:break
if len(sys.argv)>1:
    for line in sys.argv[1:]:run(line)
else:
    run('#home|=:1250')
    while True:
        try:s=input('STEP> ')
        except EOFError:break
        if s=='exit':break
        run(s)
browser.close()
p.stop()
