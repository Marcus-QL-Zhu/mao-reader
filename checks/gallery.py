"""Validate local documentation, review records, gallery links and language deep links."""
from pathlib import Path
import hashlib
import json
import re
from urllib.parse import urlsplit,parse_qs,unquote
from look import get_browser,sync_playwright,out

root=Path.cwd()
def docs():
    for f in ['README.md','DEVELOPMENT.md','SOURCES.md','review/修正与验收.md']:
        p=root/f
        refs=re.findall(r'\]\(([^)]+)\)',p.read_text(encoding='utf-8'))
        count=0
        for ref in refs:
            path=urlsplit(ref)
            if path.scheme or not path.path:continue
            target=(p.parent/unquote(path.path)).resolve()
            assert target.is_relative_to(root) and target.exists(),(p,target)
            count+=1
        print(f,count,'local references',flush=True)
    ids={name:hashlib.sha256((root/name).read_bytes()).hexdigest() for name in ('落笔之前.html','before-the-ink-web.zip')}
    reports=list((root/'review'/'release').glob('*.json'))
    assert len(reports)==9
    for f in reports:
        item=json.loads(f.read_text(encoding='utf8'))
        assert item['artifacts']==ids and item['exit']==0,(item['suite'],'stale report')
    print('9 matching test reports',flush=True)

def gallery():
    errors=[]
    with sync_playwright() as a:
        b=get_browser(a)
        ctx=b.new_context(locale='zh-CN',reduced_motion='reduce',viewport={'width':1440,'height':900})
        ctx.set_offline(True)
        p=ctx.new_page()
        p.on('pageerror',lambda e:errors.append(str(e)[:200]))
        p.on('request',lambda r:errors.append(r.url[:130]) if r.url.startswith('http') else None)
        p.goto((root/'preview'/'index.html').as_uri())
        pics=p.evaluate('''async()=>{const imgs=[...document.images];await Promise.all(imgs.map(el=>{el.loading='eager';return el.decode()}));return imgs.map(el=>el.naturalWidth)}''')
        assert len(pics)==18 and min(pics)>=320
        for w in [1440,768,390,320]:
            p.set_viewport_size({'width':w,'height':900})
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            p.screenshot(path=out/f'gallery-{w}.png')
        links=p.locator('a').evaluate_all("els=>els.map(el=>el.href)")
        p.set_viewport_size({'width':1220,'height':870})
        sources=[x for x in links if '.html' in x]
        assert len(sources)==21
        for url in sources:
            o=urlsplit(url)
            p.goto(url,wait_until='domcontentloaded')
            parts=o.fragment.split('/')
            main={'read':'.reader','atlas':'.chart-main','village':'[data-role]','dispatch':'.dossier','home':'.front-page','crossing':'.cross-spread'}.get(parts[0])
            if parts[0]=='atlas':main=f'[data-epoch="{parts[1]}"]'
            if parts[0]=='thread':
                main='.lamp-ledger' if parts[-1]=='table' else '.chapter-'+parts[1]
            if parts[0]=='read':main=f'[data-block="{parts[2]}"].highlighted'
            assert main,url
            p.wait_for_selector(main,timeout=15000)
            if o.query:
                assert p.evaluate("document.documentElement.lang").startswith(parse_qs(o.query)['lang'][0])
            if parts[0]=='atlas' and len(parts)>2:
                p.wait_for_selector('[data-faction="'+parts[2]+'"][aria-pressed=true]')
        ctx.close();b.close()
    assert not errors,errors
    print('Gallery 4 widths, 18 screenshots, 21 reader links. No external network.',flush=True)
if __name__=='__main__':
    gallery()
    docs()
