"""Check or refresh the mobile review page after the two offline Edge suites.

Only --open-links launches a browser. Only --refresh writes review files.
Run it at the project root with the standalone edition in place.
"""
import argparse
from collections import Counter
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import struct
from urllib.parse import parse_qs, urlsplit


ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / 'review/mobile'
RUNS = ROOT / '.cache/woodcut'
READER = ROOT / '落笔之前·木刻版.html'
TOTALS = dict(returns=6, contents=6, paired=9, notes=3, refs=6, index=3,
              study=12, continuity=3, touch=8, layout=14)


class Gallery(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.images, self.ids = [], [], set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'img':
            assert attrs.get('alt')
            self.images.append(attrs['src'])
        if tag == 'a':
            self.links.append(attrs['href'])
        if 'id' in attrs:
            self.ids.add(attrs['id'])


def verify(results, texts):
    digest = sha256(READER.read_bytes()).hexdigest()
    assert results['html'] == texts['html'] == digest, 'Results are for a different HTML file'
    assert results['edge'] and texts['edge']
    assert not results['errors'], results['errors'][:1]
    assert Counter(row[0] for row in results['runs']) == TOTALS
    cases = set()
    for kind, *args, info in results['runs']:
        case = (kind, *args)
        assert case not in cases, case
        cases.add(case)
        if kind == 'layout':
            assert info == {'stops': 66, 'buttons': 132}
        if kind == 'study':
            assert info == {'studies': 10, 'anchors': 25 if args[1] in (320, 390) else 10}
    assert (texts['width'], texts['height']) == (320, 568)
    assert len(texts['runs']) == 7
    assert {(x['lang'], x['pair']) for x in texts['runs']} == {
        ('zh', None), ('en', None), ('ja', None),
        ('zh', 'en'), ('zh', 'ja'), ('en', 'zh'), ('ja', 'zh')}
    for run in texts['runs']:
        dual = bool(run['pair'])
        assert run['works'] == 159 and run['total'] == 5041
        assert run['parallel'] == (5041 if dual else 0)
        assert run['size'] == ('32px' if dual else '20px')
        assert run['notes'] == (2450 if dual else 1225)
        for key in ('defects', 'missingRefs', 'badDates', 'overflowCount', 'names', 'format', 'whitespace'):
            assert not run[key], (key, run[key])


def try_links():
    """Tap every trial in the actual gallery in an isolated, offline profile."""
    from playwright.sync_api import sync_playwright
    gallery = (REVIEW / 'index.html').as_uri()
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='msedge', headless=True, chromium_sandbox=True,
                                     args=['--no-first-run', '--disable-background-networking'])
        try:
            ctx = browser.new_context(offline=True, has_touch=True, is_mobile=True,
                                      reduced_motion='reduce', device_scale_factor=2,
                                      viewport={'width': 320, 'height': 568})
            p = ctx.new_page()
            p.set_default_timeout(9500)
            p.on('pageerror', lambda e: errors.append(str(e)[:250]))
            p.on('requestfailed', lambda r: errors.append(r.url[:120]))
            p.goto(gallery)
            p.evaluate("""async () => {
                for (const img of document.images) img.loading = 'eager'
                await Promise.all([...document.images].map(img => img.decode()))
            }""")
            for w, h in [(1280, 810), (568, 320), (390, 844), (320, 568)]:
                p.set_viewport_size({'width': w, 'height': h})
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), w
            links = p.locator('figure figcaption a')
            assert links.count() == 30
            for i in range(30):
                link = links.nth(i)
                url = urlsplit(link.get_attribute('href'))
                assert (REVIEW / url.path).resolve() == READER
                mode, item, at = url.fragment.split('/')
                args = parse_qs(url.query)
                lang, = args['lang']
                link.tap()
                if mode == 'read':
                    reader = f'#reader[data-article="{item}"]'
                    if 'study' in args:
                        assert args['study'] == [item] and at == '0'
                        selector = reader + ' .study[open]'
                    else:
                        selector = reader + f' [data-block="{at}"]' + ('.located' if at != '0' else '')
                else:
                    selector = f'#film[data-scene="{item}"]'
                p.wait_for_selector(selector)
                assert p.locator('#folio').get_attribute('lang').split('-')[0] == lang, url
                assert urlsplit(p.url).fragment == url.fragment, (p.url, url)
                assert not errors, (url, errors[:2])
                p.go_back()
                p.wait_for_selector('figure figcaption a')
            assert not errors, errors[:2]
            print('Offline Edge', browser.version, '4 gallery widths, 30 images and 30 round trips')
        finally:
            browser.close()


def main(refresh):
    gallery = Gallery()
    gallery.feed((REVIEW / 'index.html').read_text(encoding='utf-8'))
    assert len(gallery.images) == len(set(gallery.images)) == 30
    files = {
        'checks.json': RUNS / 'studies/test-mobile.json',
        'fulltext.json': RUNS / 'phone-text.json'
    }
    blocks = {name: (path if refresh else REVIEW / name).read_bytes().replace(b'\r\n', b'\n')
              for name, path in files.items()}
    verify(json.loads(blocks['checks.json']), json.loads(blocks['fulltext.json']))
    for name in gallery.images:
        assert re.fullmatch('[a-z0-9-]+[.]png', name) and name in gallery.links
        if refresh:
            hits = [RUNS / part / name for part in ('studies', 'mobile') if (RUNS / part / name).is_file()]
            assert len(hits) == 1, name
            source = hits[0]
        else:
            source = REVIEW / name
        png = blocks[name] = source.read_bytes()
        assert png.startswith(bytes.fromhex('89504e470d0a1a0a')), name
        w, h = struct.unpack('>II', png[16:24])
        if 'rotated' in name:
            w, h = h, w
        width = int(name.split('-')[1].split('x')[0])
        assert w == width and h <= {320: 568, 360: 740, 390: 844}[width], (name, w, h)
    jumps = 0
    for href in gallery.links:
        loc = urlsplit(href)
        assert not loc.scheme and not loc.netloc and not Path(loc.path).is_absolute()
        if not loc.path:
            assert loc.fragment in gallery.ids, href
            continue
        path = (REVIEW / loc.path).resolve()
        assert path.is_relative_to(ROOT) and (loc.path in blocks or path.is_file()), href
        if path == READER and loc.fragment:
            assert re.fullmatch(r'(walk|read)/[a-z0-9-]+/\d+', loc.fragment)
            jumps += 1
    assert jumps == len(gallery.images)
    if refresh:
        for name, data in blocks.items():
            (REVIEW / name).write_bytes(data)
    print('Mobile review:', sum(TOTALS.values()), 'scenarios, 7 full-book layouts,',
          jumps, 'screens and jumps, HTML digest confirmed')


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--refresh', action='store_true', help='copy validated local reports and screenshots')
    args.add_argument('--open-links', action='store_true', help='tap gallery links in offline headless Edge')
    options = args.parse_args()
    main(options.refresh)
    if options.open_links:
        try_links()
