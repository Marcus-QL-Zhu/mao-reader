"""Test the thematic bookshelf, including actual destinations and mobile re-entry."""
from pathlib import Path
from hashlib import sha256
import json
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
edition = root / '落笔之前·木刻版.html'
out = root / '.cache/woodcut/themes'
out.mkdir(parents=True, exist_ok=True)
targets = {
    'land': ('v1-09', 18), 'work': ('v4-20', 17), 'front': ('border', 32),
    'japan': ('print', 18), 'peace': ('v4-50', 25), 'power': ('v4-64', 10),
    'learn': ('practice', 11), 'press': ('stage', 10), 'world': ('v4-68', 18)
}
report = dict(html=sha256(edition.read_bytes()).hexdigest(), visits=[], errors=[])
errors = report['errors']


def exercise(browser, lang, w, h):
    key = f'{lang}-{w}x{h}'
    mobile = w < 1000
    ctx = browser.new_context(offline=True, is_mobile=mobile, has_touch=mobile,
                              viewport=dict(width=w, height=h), reduced_motion='reduce')
    p = ctx.new_page()
    p.set_default_timeout(5600)
    p.on('pageerror', lambda err: errors.append(str(err)[:300]))
    p.on('requestfailed', lambda req: errors.append(req.url[:120]))
    p.on('request', lambda req: errors.append(req.url[:120]) if req.url.startswith(('http:', 'https:')) else None)
    def hit(selector):
        el = p.locator(selector)
        el.tap() if mobile else el.click()
        p.wait_for_timeout(75)

    def check(place):
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(105)
        problems = p.evaluate("""() => {
          const qs = '#desk,.library,.shelf-modes,.shelf-modes select,.only-activities,.subject-invitation,.subject-invitation button,.work-list,.work-list button,.shelf-empty'
          return [...document.querySelectorAll(qs)].filter(el => {
            const r=el.getBoundingClientRect()
            if(!r.width || !r.height)return false
            return r.x < -2 || r.right>innerWidth+2 || el.scrollWidth>el.clientWidth+2 ||
              el.matches('button,select') && r.height<41
          }).slice(0,2).map(el=>[el.outerHTML.slice(0,88),el.clientWidth,el.scrollWidth])
        }""")
        if problems:
            errors.append([key, place, problems])
        if place in ('japan', 'land', 'all') or problems:
            p.screenshot(path=out/f'{key}-{place}.png', scale='css', animations='disabled')

    choose = p.locator('.subject-select select')
    try:
        p.goto(edition.as_uri()+'?lang='+lang+'#cover')
        hit('[data-cover="library"]')
        assert p.locator('[data-work]').count() == 159
        assert p.locator('.try-here').count() == 159
        assert choose.locator('option').count() == 10
        check('all')
        before = set()
        for name, (destination, count) in targets.items():
            choose.select_option(name)
            start = f'[data-start-theme="{name}"]'
            p.wait_for_selector(start)
            check(name)
            ids = p.locator('[data-work]').evaluate_all('els=>els.map(e=>e.dataset.work)')
            assert len(ids) == count and not before.intersection(ids), (key, name, len(ids))
            before.update(ids)
            hit(start)
            if destination.startswith('v'):
                p.wait_for_selector(f'#reader[data-article="{destination}"] .study[open]')
            else:
                p.wait_for_selector(f'#film[data-scene="{destination}"]')
                if destination == 'print':
                    assert p.url.endswith('#walk/print/0'), p.url
            report['visits'].append([key, name, p.url.split('#')[-1]])
            hit('[data-tool="library"]')
            assert choose.input_value() == name
        assert len(before) == 159
        choose.select_option('power')
        hit('.volumes button:nth-child(2)')
        hit('.shelf-empty button')
        assert choose.input_value() == ''
        assert p.locator('[data-work]').count() == 159
        hit('.only-activities')
        assert p.locator('.try-here').count() == 0
        hit('[data-work="v3-12"]')
        diagram = '#reader[data-article="v3-12"] .sketch[open]'
        p.wait_for_selector(diagram)
        p.wait_for_timeout(300)
        hit('.brand')
        p.wait_for_selector('[data-cover="resume"]')
        assert p.locator('.cover-resume small').inner_text() in ('互动', 'Activity', '体験')
        hit('[data-cover="resume"]')
        p.wait_for_selector(diagram)
        p.wait_for_timeout(180)
        expected = [('v3-12', 0), ('v3-09', 2), ('v3-12', 4), ('v3-12', 13)]
        assert p.locator('.sketch-to').count() == len(expected)
        for i, (work, at) in enumerate(expected):
            hit(f'.sketch-to >> nth={i}')
            p.wait_for_selector(f'#reader[data-article="{work}"] [data-cross-return]')
            p.wait_for_selector(f'.text-block[data-block="{at}"]'+('.located' if at else ''))
            hit('[data-cross-return]')
            p.wait_for_selector(diagram)
            p.wait_for_timeout(210)
            assert p.locator('.sketch-to').nth(i).evaluate("""e=>{
                const r=e.getBoundingClientRect(), box=e.closest('#pages').getBoundingClientRect()
                return document.activeElement===e && r.bottom>box.top && r.top<box.bottom
            }""")
        hit('[data-tool="library"]')
        assert p.locator('.only-activities').get_attribute('aria-pressed') == 'true'
        hit('.only-activities')
        hit('[data-activity="v4-63"]')
        p.wait_for_selector('#reader[data-article="v4-63"] .study[open]')
        p.wait_for_timeout(265)
        hit('.brand')
        p.wait_for_selector('[data-cover="resume"]')
        assert p.locator('.cover-resume small').inner_text() in ('互动', 'Activity', '体験')
        hit('[data-cover="resume"]')
        p.wait_for_selector('#reader[data-article="v4-63"] .study[open]')
        hit('[data-tool="library"]')
        hit('[data-activity="v3-19"]')
        p.wait_for_selector('#reader[data-article="v3-19"] .study[open] .print-entry')
        hit('.brand')
        p.wait_for_selector('[data-cover="resume"]')
        assert p.locator('.cover-resume small').inner_text() in ('对读', 'Compare', '読み比べ')
        hit('[data-cover="resume"]')
        p.wait_for_selector('#reader[data-article="v3-19"] .study[open] .print-entry')
        hit('[data-tool="library"]')
        # The White Paper is named in both the work and the activity.
        p.fill('.library input', {'zh':'白皮书', 'en':'White Paper', 'ja':'白書'}[lang])
        p.wait_for_selector('[data-work="v4-68"] b mark')
        p.wait_for_selector('[data-activity="v4-68"] em mark')
        hit('[data-work="v4-68"]')
        p.wait_for_selector('#reader[data-article="v4-68"]')
        assert not p.locator('.study[open]').count()
        print('OK', key, len(before), 'works, 9 entry points, reset and shortcuts', flush=True)
    except Exception as err:
        errors.append([key, str(err)[:300]])
        p.screenshot(path=out/f'{key}-failure.png', scale='css')
        raise
    finally:
        ctx.close()


with sync_playwright() as pw:
    b = pw.chromium.launch(channel='msedge', headless=True, chromium_sandbox=True,
                           args=['--no-first-run', '--disable-background-networking'])
    report['edge'] = b.version
    try:
        for size in [(320, 568), (390, 844), (568, 320), (1280, 810)]:
            for lang in ('zh', 'en', 'ja'):
                exercise(b, lang, *size)
    finally:
        b.close()
        (out/'report.json').write_text(json.dumps(report, indent=1, ensure_ascii=False), encoding='utf8')
    assert report['html'] == sha256(edition.read_bytes()).hexdigest()
    assert not errors, errors[:5]
