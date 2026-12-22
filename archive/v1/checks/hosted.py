"""Serve the production folder over loopback in a short-lived test. Reject all other hosts."""
from look import *
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
import functools
from playwright.sync_api import expect
from contextlib import contextmanager
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
@contextmanager
def site(root):
    handler=functools.partial(Handler,directory=str(root))
    web=ThreadingHTTPServer(('127.0.0.1',0),handler)
    worker=Thread(target=web.serve_forever,daemon=True)
    worker.start()
    try:yield f'http://127.0.0.1:{web.server_port}/'
    finally:
        web.shutdown()
        worker.join(timeout=4)
        web.server_close()
def check(b,base):
    ctx=b.new_context(viewport={'width':1320,'height':900},locale='en-US',reduced_motion='no-preference')
    p=ctx.new_page()
    errors=[];urls=[]
    p.on('pageerror',lambda e:errors.append(str(e)[:200]))
    p.on('console',lambda m:errors.append(m.text[:180]) if m.type=='error' else None)
    p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
    def only_local(r):
        u=r.request.url
        if u.startswith(base) or u.startswith(('data:','blob:')):
            urls.append(u.removeprefix(base)[:84]);r.continue_()
        else:errors.append('unexpected network '+u[:96]);r.abort()
    ctx.route('**/*',only_local)
    p.set_default_timeout(9000)
    p.goto(base+'?lang=ja#read/v2-05/24')
    p.wait_for_selector('.text-row.highlighted')
    p.evaluate('document.fonts.ready')
    row=p.locator('[data-block="24"]')
    expect(row.locator('.para')).to_contain_text('捕虜')
    assert 50<row.bounding_box()['y']<140,row.bounding_box()
    p.locator('.read-actions button').nth(5).click()
    p.locator('#read-lang').select_option('en')
    p.locator('dialog header button').click()
    expect(row.locator('.para')).to_contain_text('prisoners')
    p.locator('.read-actions button').nth(3).click()
    expect(row.locator('.para')).to_have_count(2)
    expect(row.locator('.para').last).to_contain_text('俘虏')
    p.locator('.read-actions button').nth(5).click()
    p.locator('#read-lang').select_option('zh')
    p.locator('#pair-lang').select_option('ja')
    p.locator('dialog header button').click()
    expect(row.locator('.para').last).to_contain_text('捕虜')
    p.wait_for_timeout(500)
    assert 50<row.bounding_box()['y']<140,row.bounding_box()
    print('Pass: direct hash, language selector, hosted bilingual format and reading position.',flush=True)
    p.evaluate("location.hash='atlas/east/tokyo'")
    p.wait_for_selector('.map-point')
    p.screenshot(path=out/'atlas-start.png')
    p.locator('.play-places').click()
    expect(p.locator('.play-places')).to_have_attribute('aria-pressed','true')
    p.wait_for_timeout(1380)
    expect(p.locator('.map-control')).to_contain_text('1.7×')
    p.screenshot(path=out/'atlas-target.png')
    p.wait_for_function("document.querySelector('.map-entry h2')?.innerText.includes('长沙')",timeout=16000)
    p.wait_for_timeout(1300)
    p.locator('.play-places').click()
    expect(p.locator('.play-places')).to_have_attribute('aria-pressed','false')
    p.locator('.tour-controls .icon').last.click()
    p.wait_for_timeout(1330)
    expect(p.locator('.map-entry h2')).to_have_text('沈阳')
    p.locator('.map-zoom .icon').last.click()
    expect(p.locator('.map-control')).to_contain_text('1.0×')
    p.locator('.atlas-tabs button').last.click()
    p.wait_for_selector('.map-point')
    p.locator('.tour-controls .icon').first.click()
    p.wait_for_timeout(1280)
    expect(p.locator('.map-entry h2')).to_have_text('上海')
    p.screenshot(path=out/'atlas-central-tour.png')
    assert (out/'atlas-target.png').read_bytes()!=(out/'atlas-start.png').read_bytes()
    print('Pass: timed terrain tour, pause, previous and next, reset and area switching.',flush=True)
    p.evaluate("location.hash='scene/hunan'")
    p.wait_for_selector('.scene-frame img')
    p.locator('.scene-frame img').first.evaluate('e=>e.decode()')
    p.locator('.scene-frame .recon').click()
    links=p.locator('dialog .source-link')
    assert links.count()>=20 and all(s.startswith('https://') for s in links.evaluate_all('els=>els.map(el=>el.href)'))
    p.keyboard.press('Escape')
    assert not errors,errors
    assert sum(u.startswith('texts/') for u in urls)==13,urls
    assert any(u.startswith('fonts/') for u in urls)
    print('Pass: static assets, 13 text files, fonts, source list, no unrequested remote connections.',flush=True)
    ctx.close()
if __name__=='__main__':
    with site(Path('dist').resolve()) as base, sync_playwright() as agent:
        browser=get_browser(agent)
        try:check(browser,base)
        finally:browser.close()
