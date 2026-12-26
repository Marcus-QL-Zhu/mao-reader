"""Check that a reader's historical inferences follow the actual controls.

These tests check amounts, dates, provenance, drafts, map context and reloads.
The 127-work navigation and layout matrix lives in period_verify.py.
"""
from pathlib import Path
from hashlib import sha256
from playwright.sync_api import sync_playwright
import json
import re

root = Path(__file__).resolve().parents[1]
edition = root / '落笔之前·木刻版.html'
out = root / '.cache/woodcut/stories'
out.mkdir(parents=True, exist_ok=True)
report = dict(html=sha256(edition.read_bytes()).hexdigest(), flows=[], errors=[])
errors = report['errors']


def run(b, lc):
    ctx = b.new_context(offline=True, viewport=dict(width=390, height=844), is_mobile=True,
                        device_scale_factor=2, has_touch=True, reduced_motion='reduce')
    p = ctx.new_page()
    p.set_default_timeout(6500)
    p.on('pageerror', lambda e: errors.append(str(e)[:240]))
    p.on('requestfailed', lambda r: errors.append(r.url[:115]))
    p.on('request', lambda r: errors.append(r.url[:115]) if r.url.startswith(('http:', 'https:')) else None)
    work = ''

    def hit(s):
        p.locator(s).tap()
        p.wait_for_timeout(74)

    def turn(i, n):
        s = f'.period [data-dial="{i}"][data-to="{n}"]'
        hit(s)
        assert p.locator(s).get_attribute('aria-pressed') == 'true'

    def open_work(w):
        nonlocal work
        work = w
        p.goto(edition.as_uri()+f'?lang={lc}&study={w}#read/{w}/0')
        p.wait_for_selector(f'#reader[data-article="{w}"] details[open] .period')
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(145)
        assert p.locator('#folio').get_attribute('lang').startswith(lc)

    def passed():
        assert not errors, errors[:3]
        report['flows'].append((lc, work))
        print('OK', lc, work, flush=True)

    def values(s):
        return list(map(int, re.findall(r'\d+', p.locator(s).inner_text())))

    def change_language(lang):
        p.locator('.mobile-lang select').select_option(lang)
        p.wait_for_function("lang=>document.querySelector('#folio').lang.startsWith(lang)", arg=lang)

    try:
        open_work('v1-18')
        periods = []
        for n in range(3):
            turn(0, n)
            title = p.locator('.negative>b').inner_text()
            first = p.locator('.period .study-result').inner_text()
            hit('.period .emulsion')
            assert p.locator('.period .study-result').inner_text() != first
            assert p.locator('.negative>b').inner_text() == title
            periods.append(title)
        assert len(set(periods)) == 3
        passed()

        open_work('v2-12')
        pins = p.locator('.town-imprint svg path[transform="scale(1.55)"]')
        assert not pins.count()
        turn(0, 1)
        june = pins.evaluate_all("xs=>xs.map(x=>x.getAttribute('fill'))")
        assert len(set(june)) == 2, june
        turn(1, 1)
        hit('.view-atlas[data-inspect="jun26"]')
        p.wait_for_selector('#desk .mapdate select')
        assert p.input_value('.mapdate select') == 'jun26'
        p.go_back()
        p.wait_for_selector('#desk', state='detached')
        assert p.locator('.period [data-dial="0"][aria-pressed=true]').get_attribute('data-to') == '1'
        turn(0, 2)
        july = pins.evaluate_all("xs=>xs.map(x=>x.getAttribute('fill'))")
        assert len(july) == 2 and len(set(july)) == 1 and july != june
        passed()

        open_work('v2-30')
        text = '工歇 · 1939 / <draft> & 読書'
        hit('.return-mail [data-reveal="2"]')
        p.locator('.copy-table textarea').fill(text)
        hit('.case-primary[data-reveal="1"]')
        assert text in p.locator('.private-note').inner_text()
        assert not p.locator('.private-note draft').count()
        p.wait_for_timeout(480)
        p.reload()
        p.wait_for_selector('.copy-table textarea')
        assert p.locator('.copy-table textarea').input_value() == text
        passed()

        open_work('v2-37')
        for i, rent in enumerate((60, 45, 40, 30)):
            turn(0, i)
            assert values('.crop-division') == [rent, 100-rent]
            assert p.locator('.rice-account [data-rent="true"]').count() == rent//5
            assert p.locator('.rice-account [data-rent="false"]').count() == (100-rent)//5
        turn(1, 2)
        turn(2, 2)
        for language in ('ja', 'en', 'zh', lc):
            change_language(language)
            assert values('.crop-division') == [30, 70]
            assert '1948' in p.locator('.period .study-result').inner_text()
        hit('.study-controls button:first-child')
        assert values('.crop-division') == [60, 40]
        assert '1940' in p.locator('.period .study-result').inner_text()
        passed()

        open_work('v3-07')
        wall = p.locator('svg.painted-wall')
        strokes = wall.locator('path').count()
        turn(2, 1)
        assert wall.locator('circle').count() == 1
        first = wall.locator('circle').get_attribute('cx')
        turn(2, 2)
        assert wall.locator('circle').get_attribute('cx') != first
        hit('.poster-letter [data-reveal="1"]')
        assert wall.locator('path').count() < strokes
        turn(0, 1)
        assert wall.locator('g[transform*="scale"]').count() == 1
        passed()

        open_work('v3-09')
        for i, supplied in enumerate((12, 8, 6)):
            turn(0, i)
            for j, due in enumerate((10, 8, 6)):
                turn(1, j)
                assert p.locator('.balance-line').inner_text().startswith(f'{supplied} − {due} = {supplied-due}')
                assert p.locator('.ink-bar i[data-over=true]').count() == max(0, due-supplied)
        passed()

        open_work('v4-54')
        for i in range(5):
            hit(f'.city-duty [data-toggle="{i}"]')
        assert values('.duty-count') == [5, 2, 3]
        assert p.locator('.duty-stop>div').count() == 3
        turn(1, 1)
        assert values('.duty-count') == [5, 5, 0]
        assert not p.locator('.duty-stop>div').count()
        turn(1, 0)
        assert values('.duty-count') == [5, 2, 3]
        passed()

        open_work('v4-63')
        diagram = p.locator('.river-sheet')
        early = diagram.locator('text').last.text_content()
        assert re.search('April|四月', early)
        assert not re.search('July|七月', early)
        turn(1, 1)
        claim = p.locator('.river-reading .dispatch-strip').inner_text()
        hit('.river-reading [data-reveal="2"]')
        reply = p.locator('.period .study-result').inner_text()
        assert claim != reply and ('南京' in reply or 'Nanjing' in reply)
        turn(0, 1)
        assert re.search('July|七月', diagram.locator('text').last.text_content())
        assert p.locator('.river-reading .dispatch-strip').inner_text() != claim
        turn(0, 0)
        assert diagram.locator('text').last.text_content() == early
        assert p.locator('.river-reading .dispatch-strip').inner_text() == claim
        passed()
    except Exception as exc:
        errors.append([lc, work, str(exc)[:420]])
        p.screenshot(path=out/f'{lc}-{work}-error.png', scale='css')
        raise
    finally:
        ctx.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='msedge', headless=True, chromium_sandbox=True,
                                 args=['--no-first-run', '--disable-background-networking'])
    report['edge'] = browser.version
    try:
        for lang in ('zh', 'en', 'ja'):
            run(browser, lang)
    finally:
        browser.close()
        (out/'report.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding='utf8')
    assert len(report['flows']) == 24 and not errors, errors[:2]
    assert report['html'] == sha256(edition.read_bytes()).hexdigest()
