"""Check the released ZIP under /reader/. Follow every language guide on a phone.

Only the loopback origin of the in-memory ZIP server may be accessed.
Open the text and the historical introduction for each of the 477 guide entries.
--sample opens each type in each language.
--refresh archives a complete run. --check verifies it without opening a browser.
"""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
from zipfile import ZipFile

book = Path('落笔之前·木刻版-web.zip')
dest = Path('.cache/woodcut/guide')
dest.mkdir(parents=True, exist_ok=True)
lang_paths = {'zh':'index', 'en':'en', 'ja':'ja'}
sample = {'v1-01','v1-02','v1-17','v2-23','v3-05','v3-19','v4-09','v4-50','v4-62','v4-70'}
parser = argparse.ArgumentParser(description=__doc__)
mode = parser.add_mutually_exclusive_group()
mode.add_argument('--sample', action='store_true')
mode.add_argument('--refresh', action='store_true')
mode.add_argument('--check', action='store_true')
args = parser.parse_args()
signature = sha256(book.read_bytes()).hexdigest()
# Rebuilding the same edition may change only the ZIP timestamps. Also check
# the names and bytes of all files as served, independently of the container.
with ZipFile(book) as archive:
    members = {n:sha256(archive.read(n)).hexdigest() for n in sorted(archive.namelist())}
    assert len(members) == len(archive.namelist()) and 'index.html' in members
payload = sha256(json.dumps(members, sort_keys=True).encode()).hexdigest()
saved = Path('review/reading/guide.json')
report = {'zip':signature, 'content':payload, 'files':len(members),
          'viewport':[320,568], 'runs':{}, 'texts':{}, 'errors':[]}
path = dest / ('sample.json' if args.sample else 'all.json')


def save():
    path.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding='utf8')


def verify(browser, root, lang):
    # Use a different browser language, so an implicit choice cannot pass.
    ctx = browser.new_context(is_mobile=True, has_touch=True,
        viewport={'width':320,'height':568}, locale='ja-JP' if lang=='en' else 'en-US',
        reduced_motion='reduce', device_scale_factor=1)
    errors = report['errors']
    tag = 'guide'

    def allow(route):
        if route.request.url.startswith(root):
            route.continue_()
        else:
            errors.append([lang, tag, route.request.url[:140]])
            route.abort()

    ctx.route('http**://**/*', allow)
    ctx.on('response', lambda r:errors.append([lang, tag, r.url[:140]]) if r.status>=400 else None)
    try:
        p = ctx.new_page()
        p.on('pageerror', lambda e:errors.append([lang,tag,str(e)[:240]]))
        p.set_default_timeout(9000)
        p.goto(root+'guide/'+lang_paths[lang]+'.html')
        entries = p.locator('article').evaluate_all("""cards=>cards.map(card=>({
            id:card.id, kind:card.dataset.state, lead:card.querySelector('.piece p').textContent,
            title:card.querySelector('h3 .open').textContent, text:card.querySelector('h3 .open').href,
            href:card.querySelector('.enter').href
        }))""")
        assert len({x['id'] for x in entries})==159
        assert Counter(x['kind'] for x in entries)=={'study':92,'print':48,'scene':15,'sketch':4}
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        texts = report['texts'][lang] = []
        visited = report['runs'][lang] = []
        for entry in entries:
            tag, kind = entry['id'], entry['kind']
            if args.sample and tag not in sample:
                continue
            try:
                # A direct title link should put the book and first paragraph in the
                # selected language at the reader's disposal, independent of the guide.
                text = entry['text']
                assert text == root + 'index.html?lang=' + lang + '#read/' + tag + '/0', text
                p.goto(text, wait_until='domcontentloaded')
                article = p.locator('#reader[data-article="'+tag+'"]')
                article.locator('.text-block[data-block="0"]').wait_for(state='visible')
                assert p.locator('#folio').get_attribute('lang').startswith(lang)
                title = entry['title'].strip()
                assert article.locator('.toc-btn .pocket b').text_content().strip()==title, title
                assert not article.locator('details.study[open],details.sketch[open]').count()
                texts.append(tag)
                href = entry['href']
                assert href.startswith(root+'index.html?lang='+lang), href
                p.goto(href, wait_until='domcontentloaded')
                if kind=='scene':
                    _, scene, step = href.split('#')[-1].split('/')
                    p.wait_for_selector('#film[data-scene="'+scene+'"]')
                    if tag=='v1-02':
                        p.locator('.stops .stop:last-child').tap()
                        panel = '#page'
                    else:
                        panel = '.frame[data-step="'+step+'"]'
                else:
                    panel = '#reader[data-article="'+tag+'"] '+('.sketch' if kind=='sketch' else '.study')+'[open]'
                intro = p.locator(panel+' .occasion')
                intro.wait_for(state='visible')
                assert intro.text_content().strip()==entry['lead'].strip(), 'guide and reader disagree'
                assert p.locator('#folio').get_attribute('lang').startswith(lang)
                if kind!='scene':
                    assert p.locator(panel+' .occasion-title').text_content().strip()==title, title
                    p.wait_for_selector('[data-start-text]')
                    p.evaluate('()=>document.fonts.ready')
                    p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))')
                    top = p.locator(panel).evaluate("el=>el.getBoundingClientRect().top-el.closest('#pages').getBoundingClientRect().top")
                    assert -2<=top<75, ('material below fold',top)
                    assert bool(p.locator(panel+' .print-spread').count())==(kind=='print')
                visited.append(tag)
            except Exception as exc:
                errors.append([lang, tag, str(exc)[:300]])
                print('FAIL',errors[-1],flush=True)
                p.screenshot(path=dest/(lang+'-'+tag+'.png'), animations='disabled', scale='css')
                if len(errors)>=8:
                    raise
            if len(visited)%25==0:
                save()
                print('ZIP',lang,len(visited),flush=True)
        assert texts == visited and len(visited)==(len(sample) if args.sample else 159)
        print('ZIP',lang,len(visited),'title links, guide links and opening passages OK',flush=True)
    finally:
        save()
        ctx.close()


def check(data):
    assert data['content'] == payload and data['files'] == len(members), 'website changed'
    assert data['edge'] and data['viewport'] == [320,568] and not data['errors']
    ids = set(json.loads(saved.with_name('findings.json').read_text('utf8')))
    assert len(ids) == 159 and set(data['runs']) == set(lang_paths)
    assert data['texts'] == data['runs']
    for lang, visited in data['runs'].items():
        assert len(visited) == len(ids) and set(visited) == ids, lang
    print('Verified 477 title links and 477 openings in', len(members), 'ZIP members,',
          'same archive' if data['zip'] == signature else 'same contents, repacked ZIP')


if args.check:
    check(json.loads(saved.read_text('utf8')))
    raise SystemExit

from folio_verify import hosted, sync_playwright

with hosted() as root, sync_playwright() as pw:
    browser = pw.chromium.launch(channel='msedge', headless=True, chromium_sandbox=True,
        args=['--no-first-run','--disable-background-networking'])
    try:
        report['edge'] = browser.version
        for lang in lang_paths:
            verify(browser, root, lang)
    finally:
        browser.close()
assert signature==sha256(book.read_bytes()).hexdigest()
assert not report['errors'],report['errors'][:2]
if not args.sample:
    check(report)
    if args.refresh:
        saved.write_text(json.dumps(report, ensure_ascii=False, indent=1)+'\n',encoding='utf8',newline='\n')
