"""Exercise the native language selector across rotations, including while a map is open."""
from hashlib import sha256
from pathlib import Path
import argparse
import json

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
EDITION = ROOT / '落笔之前·木刻版.html'
OUT = ROOT / '.cache/woodcut/reading'
SIZES = [(320, 568), (390, 844), (844, 390), (568, 320), (641, 960), (846, 980)]
NEXT = {'zh': 'en', 'en': 'ja', 'ja': 'zh'}
REASONS = {'zh': '锄粮田', 'en': 'grain fields', 'ja': '穀物畑'}


def run(browser, engine):
    before = sha256(EDITION.read_bytes()).hexdigest()
    results = []
    errors = []
    ctx = browser.new_context(is_mobile=True, has_touch=True, viewport=dict(width=390, height=844),
                              reduced_motion='reduce', offline=engine == 'edge', locale='ja-JP')
    try:
        if engine == 'webkit':
            # Windows WebKit's offline switch blocks even a local file.
            def local(route):
                if route.request.url.startswith(('file:', 'blob:', 'data:', 'about:')):
                    route.continue_()
                else:
                    errors.append(route.request.url[:150])
                    route.abort()
            ctx.route('**/*', local)
        p = ctx.new_page()
        p.set_default_timeout(10000)
        p.on('pageerror', lambda e: errors.append(str(e)[:250]))
        p.on('request', lambda req: errors.append(req.url[:150])
             if req.url.startswith(('http:', 'https:')) else None)
        menu = p.locator('#mast .mobile-lang select')
        chosen = p.locator('.cloth-book [data-dial="2"][data-to="2"]')

        def layout():
            p.evaluate('()=>document.fonts.ready')
            p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))')
            # Check the native hit target itself, not just the icon painted underneath it.
            info = menu.evaluate("""s=>{
                const b=s.getBoundingClientRect(), holder=s.parentElement.getBoundingClientRect()
                const over=[...document.querySelectorAll('#mast,#folio,html')].map(e=>e.scrollWidth-e.clientWidth)
                const trip=document.querySelector('.trip').getBoundingClientRect()
                const nav=document.querySelector('.navtools').getBoundingClientRect()
                const within=b.left>=0 && b.right<=innerWidth+.5 && b.top>=0 && b.bottom<innerHeight
                    && trip.right<=nav.left+1
                const hits=[[.5,.5],[.1,.1],[.1,.9],[.9,.1],[.9,.9]].every(([x,y])=>
                    document.elementFromPoint(b.x+b.width*x,b.y+b.height*y)===s)
                const diff=Math.max(...['left','right','top','bottom'].map(k=>Math.abs(holder[k]-b[k])))
                return {w:b.width,h:b.height,hits,within,diff,overflow:Math.max(...over)}
            }""")
            assert info['hits'] and info['within'] and info['diff'] <= 1, info
            assert info['overflow'] <= 1 and info['w'] >= 42 and info['h'] >= 42, info
            return info

        p.goto(EDITION.as_uri()+'?lang=zh&study=v4-12#read/v4-12/0', timeout=110000)
        chosen.wait_for()
        chosen.tap()
        assert chosen.get_attribute('aria-pressed') == 'true'
        current = 'zh'
        for w, h in SIZES:
            p.set_viewport_size(dict(width=w, height=h))
            for with_map in (False, True):
                if with_map:
                    p.locator('#mast [data-tool=map]').tap()
                    p.wait_for_selector('#desk .mapdate select')
                for _ in range(3):
                    assert menu.input_value() == current
                    layout()
                    current = NEXT[current]
                    menu.select_option(current)
                    p.wait_for_function('lc=>document.getElementById("folio").lang.startsWith(lc)', arg=current)
                    info = layout()
                    if with_map:
                        assert p.locator('#desk .mapdate select').is_visible()
                    else:
                        assert REASONS[current] in p.locator('.cloth-entries span').nth(1).inner_text()
                    results.append([w, h, with_map, current, info['overflow']])
                if with_map:
                    # The wider tablet shows both panes. Its map is not a history entry.
                    if (w, h) == (846, 980):
                        p.locator('#desk .close').tap()
                    else:
                        p.go_back()
                    p.wait_for_selector('#desk', state='detached')
                chosen.wait_for()
                assert chosen.get_attribute('aria-pressed') == 'true', (w, h, with_map)
                assert p.locator('#reader').get_attribute('data-article') == 'v4-12'
            print(engine, w, h, 'three languages in the article and the map, household choice intact', flush=True)
        assert not errors, errors
        assert before == sha256(EDITION.read_bytes()).hexdigest()
        OUT.mkdir(parents=True, exist_ok=True)
        (OUT/f'language-{engine}.json').write_text(json.dumps({
            'html': before, 'engine': engine, 'browser': browser.version, 'runs': results
        }, indent=1)+'\n', 'utf8')
    finally:
        ctx.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--engine', choices=['edge', 'webkit'], default='edge')
    name = parser.parse_args().engine
    with sync_playwright() as pw:
        b = (pw.webkit.launch(headless=True) if name == 'webkit' else
             pw.chromium.launch(channel='msedge', headless=True, chromium_sandbox=True,
                                args=['--no-first-run','--disable-background-networking']))
        try:
            run(b, name)
        finally:
            b.close()
