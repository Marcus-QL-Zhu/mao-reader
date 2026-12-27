"""Build or check a trilingual proof gallery from one tested, offline edition.

--refresh imports the three complete 85-work suites and two cover/bookshelf
runs, plus the nineteen close readings. Read-only by default. --open-links tests the archived pages in Edge.
"""
from pathlib import Path
from html import escape
from hashlib import sha256
from collections import Counter
import argparse
import json
import re
import struct

root = Path(__file__).resolve().parents[1]
reader = root / '落笔之前·木刻版.html'
cache = root / '.cache/woodcut'
gallery = root / 'review/cases'
languages = ('zh', 'en', 'ja')
pages = ('index.html', 'en.html', 'ja.html')
labels = ('中文', 'English', '日本語')
picks = ('v1-10', 'v1-18', 'v2-10', 'v2-37', 'v3-07', 'v3-09', 'v4-55', 'v4-63')
sizes = {'phone': (320, 568), 'wide-short': (568, 320), 'desktop-short': (1280, 810)}
runs = {key: cache/'period'/key/'report.json' for key in sizes}
runs.update({key: cache/key/'report.json' for key in ('themes', 'cover', 'stories')})
works = set(re.findall(r"""^\s*'(v\d-\d+)':\{""", '\n'.join(
    (root / f'folio/period/volume{i}.ts').read_text(encoding='utf8') for i in range(1, 5)), re.M))
assert len(works) == 85 and set(picks) <= works


def verify(data):
    digest = sha256(reader.read_bytes()).hexdigest()
    for key, report in data.items():
        assert report['html'] == digest, key+' report belongs to a different edition'
        assert not report['errors'], (key, report['errors'][:2])
        assert report['edge']
    assert set(data) == set(runs)
    cover, themes = data['cover'], data['themes']
    checked_works = {'v1-18','v2-12','v2-30','v2-37','v3-07','v3-09','v4-54','v4-63',
                     'v1-06','v2-19','v4-08','v4-17','v4-36','v4-37','v4-41','v4-50','v4-12','v4-26','v4-38'}
    assert set(map(tuple, data['stories']['flows'])) == {(lc, title) for lc in languages for title in checked_works}
    assert cover['flows'] == list(languages)
    assert len(set(map(tuple, cover['sizes']))) == 69
    assert len(set(map(tuple, themes['visits']))) == 108
    assert len(set(row[1] for row in themes['visits'])) == 9
    assert all(i == 9 for i in Counter(row[0] for row in themes['visits']).values())
    totals = {}
    for key, size in sizes.items():
        cases = data[key]['cases']
        assert len(cases) == 255
        assert len({s['board'] for s in cases}) == 48
        assert {(r['lang'], r['id']) for r in cases} == {(lc, wid) for lc in languages for wid in works}
        assert all((r['width'], r['height']) == size and min(r['actions'], r['sources']) > 0 for r in cases)
        count = sum(r['sources'] for r in cases)
        assert count == (993 if key == 'phone' else 255), (key, count)
        totals[key] = count
    return totals


def generate(k, lang, template):
    book = '../../落笔之前·木刻版.html?lang='+lang
    history = (root/'review/history'/pages[k]).read_text(encoding='utf8')
    def tr(s):
        words = s.split('|')
        assert len(words) == 3, s
        return escape(words[k])
    def card(wid):
        record = history.split('<article id="'+wid+'"', 1)[1].split('</article>', 1)[0]
        def content(tag):
            return record.split('<'+tag+'>', 1)[1].split('</'+tag+'>', 1)[0]
        title = content('strong')
        work = content('h3').split('>', 1)[1].split('</a>', 1)[0]
        caption = content('p')
        url = book+'&amp;study='+wid+'#read/'+wid+'/0'
        assert url in record
        pic = lang+'-'+wid+'.png'
        lead = tr('打开互动|Open activity|体験を開く')
        return f'''<figure id="{wid}">
<a class="view" href="{pic}"><img width="320" height="568" loading="lazy" src="{pic}" alt="{title}"></a>
<figcaption>
<small>{content('span')}　·　{content('time')}</small>
<h2>{title}</h2><p>{caption}</p>
<p class="work">{work}</p>
<a class="start" href="{url}">{lead} ↗</a>
</figcaption></figure>'''
    locale = ''.join('<a href="'+path+'" lang="'+languages[i]+'"'+(' aria-current="page"' if k == i else '')+'>'+labels[i]+'</a>'
                     for i, path in enumerate(pages))
    values = dict(lang=lang, menu=locale, book=book+'#cover', register='../history/'+pages[k],
                  cards='\n'.join(map(card, picks)))
    text = re.sub(r'\{\{([^{}]+)\}\}', lambda m: tr(m[1]), template)
    return re.sub(r'@(\w+)@', lambda m: values[m[1]], text)


def main(refresh):
    dest = gallery/'runs.json'
    data = ({name: json.loads(path.read_bytes()) for name, path in runs.items()} if refresh
            else json.loads(dest.read_bytes()))
    stats = verify(data)
    template = (gallery/'template.html').read_text(encoding='utf8')
    files = {}
    for k, lang in enumerate(languages):
        files[pages[k]] = generate(k, lang, template).encode()
        images = [(f'{lang}-{w}x{h}.png', cache/'cover'/f'{lang}-{w}x{h}.png', (w, h))
                  for w, h in ((1280, 720), (390, 844))]
        images += [(f'{lang}-{wid}.png', cache/'period/phone'/f'{lang}-{wid}-plate.png', sizes['phone'])
                   for wid in picks]
        for name, path, size in images:
            pic = (path if refresh else gallery/name).read_bytes()
            assert pic.startswith(b'\x89PNG\r\n\x1a\n') and struct.unpack('>II', pic[16:24]) == size
            files[name] = pic
    if refresh:
        for name, blob in files.items():
            (gallery/name).write_bytes(blob)
        dest.write_bytes((json.dumps(data, ensure_ascii=False, separators=(',', ':'))+'\n').encode())
    for name, blob in files.items():
        if name.endswith('.html'):
            assert (gallery/name).read_text(encoding='utf8') == blob.decode(), name+' is out of date'
    print('69 cover layouts, 108 thematic entries, 57 close readings, 85 activities x 3 languages x 3 viewports, returns', stats)


def test_links():
    from playwright.sync_api import sync_playwright
    errors = []
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel='msedge', headless=True, chromium_sandbox=True,
                               args=['--no-first-run', '--disable-background-networking'])
        try:
            for lang, page in zip(languages, pages):
                ctx = b.new_context(offline=True, is_mobile=True, has_touch=True, reduced_motion='reduce')
                p = ctx.new_page()
                p.set_default_timeout(9000)
                p.on('requestfailed', lambda req: errors.append(req.url[:120]))
                p.on('pageerror', lambda e: errors.append(str(e)[:300]))
                p.goto((gallery/page).as_uri())
                for w, h in [(1280, 810), (768, 1024), (568, 320), (390, 844), (320, 568)]:
                    p.set_viewport_size(dict(width=w, height=h))
                    p.evaluate("""async ()=>{
                        for(const img of document.images) img.loading='eager'
                        await document.fonts.ready
                        await Promise.all([...document.images].map(img=>img.decode()))
                    }""")
                    p.wait_for_function("() => document.querySelector('picture img').naturalWidth === (innerWidth <= 540 ? 390 : 1280)")
                    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (lang, w)
                    if w in (320, 1280):
                        p.screenshot(path=cache/'cover'/f'{lang}-{w}-gallery.png', scale='css')
                for i, wid in enumerate((*picks, 'cover')):
                    if wid == 'cover':
                        p.locator('a.book').tap()
                        p.wait_for_selector('.frontcover')
                    else:
                        p.locator('a.start').nth(i).tap()
                        p.wait_for_selector(f'#reader[data-article="{wid}"] .study[open]')
                    assert p.locator('#folio').get_attribute('lang').startswith(lang)
                    p.go_back()
                    p.wait_for_selector('figure')
                assert not errors, errors[:3]
                print(lang, 'gallery, five widths, eight activities and cover', flush=True)
                ctx.close()
        finally:
            b.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--refresh', action='store_true')
    parser.add_argument('--open-links', action='store_true')
    args = parser.parse_args()
    main(args.refresh)
    if args.open_links:
        test_links()
