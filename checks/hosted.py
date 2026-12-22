"""Serve the production folder over loopback in a short-lived test. Reject all other hosts."""
from look import *
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
import functools
from playwright.sync_api import expect
from contextlib import contextmanager
from tempfile import TemporaryDirectory
from zipfile import ZipFile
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
    p.evaluate("location.hash='atlas/jun26/tang'")
    p.wait_for_selector('.chart-point')
    p.wait_for_timeout(250)
    p.screenshot(path=out/'atlas-start.png')
    p.locator('[data-faction]').last.click()
    expect(p.locator('[data-faction]').last).to_have_attribute('aria-pressed','true')
    for layer in p.locator('.chart-layers button').all():
        layer.click()
        expect(layer).to_have_attribute('aria-pressed','false')
        layer.click()
    chart=p.locator('svg.cartography')
    chart.scroll_into_view_if_needed()
    def matrix():return chart.locator('g[transform*="scale("]').first.get_attribute('transform')
    x=matrix()
    p.locator('.chart-tools .icon').first.click()
    assert x!=matrix()
    focus=matrix()
    box=chart.bounding_box()
    a,bx=box['x']+.4*box['width'],box['y']+.5*box['height']
    p.mouse.move(a,bx)
    p.mouse.down()
    p.mouse.move(a+80,bx+50,steps=9)
    p.mouse.up()
    assert focus!=matrix()
    p.screenshot(path=out/'atlas-target.png')
    p.locator('.chart-tools .icon').last.click()
    assert x==matrix()
    p.locator('.chart-switch .secondary').click()
    p.locator('.split-slider').press('End')
    expect(p.locator('.split-slider')).to_have_value('100')
    print('Pass: layers, zoom, drag, recenter, overlay.',flush=True)
    p.evaluate("location.hash='scene/war/1'")
    p.locator('.mini-map').click()
    p.wait_for_selector('.chart-sheet')
    p.go_back()
    p.wait_for_selector('.chart-sheet',state='detached')
    expect(p.locator('.scene-steps .now')).to_have_text('02')
    p.locator('.mini-map').click()
    p.locator('.atlas-note .extract-btn').first.click()
    p.locator('.extract-foot .primary').click()
    p.wait_for_selector('.reader')
    p.go_back()
    p.wait_for_selector('.story-war')
    assert not any(u.startswith('assets/walk-') for u in urls),urls
    p.evaluate("location.hash='village'")
    p.locator('[data-role="0"]').click()
    p.wait_for_selector('.v-canvas canvas',timeout=20000)
    p.wait_for_selector('.v-wait',state='detached',timeout=20000)
    assert any(u.startswith('assets/walk-') for u in urls),urls
    p.wait_for_timeout(1000)
    p.locator('[data-place="pier"]').click()
    p.wait_for_selector('.v-sheet [data-job="ship"]',timeout=25000)
    p.locator('[data-dismiss]').click()
    p.wait_for_selector('.v-sheet',state='detached')
    print('Pass: Back dismisses map, quote detour returns to the active scene, animated village walk.',flush=True)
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
    # Serve the exact release ZIP under a subpath, never the working directory.
    with TemporaryDirectory() as temp:
        unpack=Path(temp)/'books'/'reader'
        with ZipFile('before-the-ink-web.zip') as package:
            for key in package.namelist():
                target=(unpack/key).resolve()
                assert target.is_relative_to(unpack.resolve())
                data=package.read(key)
                assert data==(Path('dist')/key).read_bytes()
                target.parent.mkdir(exist_ok=True,parents=True)
                target.write_bytes(data)
        with site(Path(temp)) as base, sync_playwright() as agent:
            browser=get_browser(agent)
            try:check(browser,base+'books/reader/')
            finally:browser.close()
