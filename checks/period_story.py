"""Check that a reader's historical inferences follow the actual controls.

These tests check amounts, dates, provenance, drafts, map context and reloads.
The 85-work navigation and layout matrix lives in period_verify.py.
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
        assert values('.duty-count') == [2, 0, 0]
        assert values('.city-duty header span') == [0, 5]
        for i in range(5):
            hit(f'.city-duty [data-toggle="{i}"]')
        assert values('.duty-count') == [2, 2, 3]
        assert p.locator('.duty-stop>div').count() == 3
        turn(1, 1)
        assert values('.duty-count') == [5, 5, 0]
        assert not p.locator('.duty-stop>div').count()
        turn(1, 0)
        assert values('.duty-count') == [2, 2, 3]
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

        # A single defeat, a local garrison and a national trend do different jobs.
        open_work('v1-06')
        hit('.letter-form [data-reveal="2"]')
        empty = p.locator('.period .study-result b').first.inner_text()
        gaps = {empty}
        for i in [0, 2, 1]:
            hit(f'.letter-form [data-toggle="{i}"]')
            gaps.add(p.locator('.period .study-result b').first.inner_text())
            assert p.locator('.spark-lines').count() == int(i == 1)
        assert len(gaps) == 4
        local = p.locator('.spark-lines').inner_text()
        turn(1, 2)
        assert p.locator('.spark-lines').inner_text() != local
        passed()

        # Distinguish a stated motive from the diplomatic document outside the article.
        open_work('v2-19')
        turn(0, 1)
        statements = p.locator('.reading-file .dispatch-strip')
        assert statements.count() == 1
        position = statements.first.inner_text()
        limit = p.locator('.period .study-result').inner_text()
        turn(3, 1)
        assert statements.count() == 2
        assert statements.first.inner_text() == position
        assert p.locator('.period .study-result').inner_text() != limit
        archive = statements.last.inner_text()
        turn(0, 2)
        assert statements.last.inner_text() == archive
        assert statements.first.inner_text() != position
        turn(3, 0)
        assert statements.count() == 1
        passed()

        # A village rent receipt cannot be carried over as a factory worker's testimony.
        open_work('v4-08')
        choices = p.locator('.counterfoil [data-dial="1"]')
        village = choices.all_inner_texts()
        turn(1, 2)
        tenant = p.locator('.period .study-result').inner_text()
        turn(0, 1)
        factory = choices.all_inner_texts()
        # Both starting options use the appointment alone. The Japanese factory
        # label spells out the verb which the village label leaves implicit.
        alone = {'zh': ('只带任命书', '只带任命书'),
                 'en': ('Appointment alone', 'Appointment alone'),
                 'ja': ('辞令だけ', '辞令だけ持参')}
        assert (village[0], factory[0]) == alone[lc]
        assert len(village) == len(factory) == 3 and set(village[1:]).isdisjoint(factory[1:])
        assert choices.first.get_attribute('aria-pressed') == 'true'
        turn(1, 2)
        assert tenant != p.locator('.period .study-result').inner_text()
        turn(0, 0)
        assert choices.first.get_attribute('aria-pressed') == 'true'
        passed()

        # Compare one household under the ceasefire and with its market cut off.
        open_work('v4-12')
        assert p.locator('.cloth-book [data-toggle]').count() == 0
        cloth = p.locator('.cloth-entries span')
        pairs = []
        july = {'zh': ('钱还在', '停工', '锄粮田'),
                'en': ('money', 'weaver', 'grain fields'),
                'ja': ('お金', '手を止める', '穀物畑')}[lc]
        for i, reason in enumerate(july):
            turn(2, i)
            entries = cloth.all_inner_texts()
            assert len(entries) == 2 and reason in entries[1], entries
            pairs.append(entries)
        assert all(len(set(column)) == 3 for column in zip(*pairs))
        assert p.locator('[data-source-line="2"]').count() == 1
        assert p.locator('[data-source-line="4"]').count() == 1
        passed()

        # The two books do not share a verdict. The fourth year meets one
        # threshold but falls short of the other. Property does not decide status.
        open_work('v4-26')
        status = p.locator('.trade-status')
        prop = p.locator('.trade-property')
        old_stock = prop.inner_text()
        turn(1, 2)
        turn(3, 1)
        short = status.inner_text()
        assert {'zh':'差一年', 'en':'One year short', 'ja':'一年足りない'}[lc] in short
        turn(0, 1)
        qualified = status.inner_text()
        assert {'zh':'可以照', 'en':'can be changed', 'ja':'変更できる'}[lc] in qualified
        assert prop.inner_text() == old_stock
        turn(2, 1)
        assert prop.inner_text() != old_stock and status.inner_text() == qualified
        turn(3, 0)
        assert status.inner_text() != qualified
        turn(0, 0)
        turn(1, 3)
        assert {'zh':'还没查过','en':'still has to be checked','ja':'確かめるまで'}[lc] in status.inner_text()
        turn(3, 1)
        assert {'zh':'可以照', 'en':'can be changed', 'ja':'変更できる'}[lc] in status.inner_text()
        passed()

        # The telegram and next day's general directive must remain distinct.
        open_work('v4-38')
        assert p.locator('.levy-book [data-toggle]').count() == 0
        assert p.locator('.levy-book button').count() == 2
        following = p.locator('.period .study-result')
        policy = following.inner_text()
        assert {'zh':'二十五日', 'en':'25 May', 'ja':'二十五日'}[lc] in policy
        ledger = p.locator('.levy-ledger dd')
        reduced = ledger.all_inner_texts()
        turn(0, 1)
        divided = ledger.all_inner_texts()
        assert len(reduced) == len(divided) == 2 and all(a != b for a,b in zip(reduced,divided))
        assert {'zh':'农民肩上', 'en':'peasants would', 'ja':'農民の肩'}[lc] in divided[1]
        assert following.inner_text() == policy
        assert p.locator('[data-cross-study="v4-39"]').count() == 1
        passed()

        # Two districts both recorded as "done" report different injuries.
        # Reading any letter cannot change the reported share of localities.
        open_work('v4-17')
        letters = {'zh': ('漏户', '赔偿', '待办'),
                   'en': ('omitted households', 'compensation', 'pending'),
                   'ja': ('漏れた戸', '弁償', 'まだ')}[lc]
        replies = []
        for i, keyword in enumerate(letters):
            turn(0, i)
            assert not p.locator('.thirds-claim .dispatch-strip').count()
            hit(f'.thirds-claim [data-toggle="{i}"]')
            assert p.locator('.thirds-claim .dispatch-strip').is_visible()
            assert values('.period .study-result b') == [2,3]
            reply = p.locator('.period .study-result').inner_text()
            assert keyword in reply, reply
            replies.append(reply)
        turn(0, 0)
        assert p.locator('.period .study-result').inner_text() == replies[0]
        passed()

        # A tally of tools cannot settle either household's classification.
        # The same prompt yields different conclusions after comparing sources of income.
        open_work('v4-36')
        labels = {'zh': ('中农', '富农'), 'en': ('middle peasants', 'rich peasant'),
                  'ja': ('中農', '富農')}[lc]
        answer = p.locator('.period .study-result')
        initial = answer.inner_text()
        turn(0, 1)
        assert answer.inner_text() == initial
        for i in (0, 1):
            hit(f'.county-witness [data-toggle="{i}"]')
            assert not any(label in answer.inner_text() for label in labels)
        hit('.county-witness [data-toggle="2"]')
        assert labels[1] in answer.inner_text()
        second = p.locator('.county-witness .slip').all_inner_texts()
        turn(0, 0)
        assert labels[0] in answer.inner_text()
        first = p.locator('.county-witness .slip').all_inner_texts()
        assert len(first) == len(second) == 3 and set(first).isdisjoint(second)
        hit('.county-witness [data-toggle="0"]')
        assert labels[0] in answer.inner_text()
        hit('.county-witness [data-toggle="1"]')
        assert not any(label in answer.inner_text() for label in labels)
        passed()

        # The two letters at Luoyang have separate evidence and replies.
        open_work('v4-37')
        turn(1, 1)
        hit('.luoyang-gate [data-reveal="2"]')
        village = p.locator('.period .study-result').inner_text()
        turn(0, 1)
        assert p.locator('[data-dial="3"][data-to="0"]').get_attribute('aria-pressed') == 'true'
        assert p.locator('[data-reveal="4"]').get_attribute('aria-expanded') == 'false'
        hit('.luoyang-gate [data-reveal="4"]')
        current = p.locator('.period .study-result').inner_text()
        turn(3, 1)
        later = p.locator('.period .study-result').inner_text()
        assert len({village, current, later}) == 3
        turn(0, 0)
        assert p.locator('.period .study-result').inner_text() == village
        turn(0, 1)
        assert p.locator('.period .study-result').inner_text() == later
        passed()

        # Carrying out a decision needs no second vote.
        open_work('v4-41')
        turn(0, 1)
        turn(1, 1)
        assert p.locator('.minutes-flow>div').count() == 3
        turn(2, 1)
        assert not p.locator('.meeting-ledger [data-dial="0"],.meeting-ledger [data-dial="1"]').count()
        assert p.locator('.minutes-flow>div').count() == 2
        turn(2, 0)
        assert p.locator('[data-dial="1"][data-to="1"]').get_attribute('aria-pressed') == 'true'
        passed()

        # All eight terms need a corresponding comparison with the New Year statement.
        open_work('v4-50')
        assert not p.locator('.treaty-desk .dispatch-strip').count()
        turn(0, 1)
        first, second, implications = set(), set(), set()
        for i in range(8):
            turn(1, i)
            first.add(p.locator('.treaty-desk .dispatch-strip').inner_text())
            second.add(p.locator('.treaty-order b').inner_text())
            implications.add(p.locator('.period .study-result').inner_text())
        assert len(first) == len(second) == len(implications) == 8
        turn(0, 0)
        assert not p.locator('.treaty-desk .dispatch-strip').count()
        assert p.locator('.treaty-order b').inner_text().startswith('8')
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
    assert len(report['flows']) == 57 and not errors, errors[:2]
    assert report['html'] == sha256(edition.read_bytes()).hexdigest()
