"""Offline, touch-first regression for every title, in each selected language.
No downloads, no server, no external sources followed. Artifacts stay in .cache.
Example: python -X utf8 checks/reading_verify.py --size 320x568 --langs zh en ja
Second engine: add --engine webkit --tag webkit --size 390x844 --snap.
"""
from pathlib import Path
import argparse
from collections import Counter
from hashlib import sha256
import json
import re
import sys
import time
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--size", default="390x844")
parser.add_argument("--engine", choices=("edge","webkit"), default="edge")
parser.add_argument("--langs", nargs="+", default=["zh", "en", "ja"], choices=["zh", "en", "ja"])
parser.add_argument("--only", nargs="+")
parser.add_argument("--tag", default="full")
parser.add_argument("--edition", type=Path, default=root/"落笔之前·木刻版.html")
parser.add_argument("--map", choices=["all", "sample", "skip"], default="all")
parser.add_argument("--desktop", action="store_true")
parser.add_argument("--snap", action="store_true")
parser.add_argument("--large", action="store_true",
                    help="Check the largest type size with parallel reading on dark paper")
parser.add_argument("--all-sources", action="store_true", help="Follow every paragraph link on all open sheets")
parser.add_argument("--stop", type=int, default=15)
args = parser.parse_args()
w, h = map(int, args.size.split("x"))
edition = args.edition.resolve()
assert root in edition.parents and edition.suffix == ".html"
assert re.fullmatch(r"[-a-zA-Z_0-9]+", args.tag)
if args.engine=="webkit" and args.tag in ("large","release","full"):
    parser.error("Keep WebKit checks in a separate --tag, e.g. webkit")
if args.large and args.tag == 'release':
    parser.error("Choose a separate tag for the large-print run")
out = root/".cache"/"woodcut"/"reading"/args.tag/args.size
out.mkdir(parents=True, exist_ok=True)
signature = sha256(edition.read_bytes()).hexdigest()
source = (root/"folio/web/guide/index.html").read_text("utf8")
works = {s[0]:(s[1],s[2]) for s in re.findall(
    r'<article id="(v.-..)"[^>]+data-state="(\w+)".*?class="enter" href="[^"]*#([^"]+)"',source,re.S)}
assert len(works) == 159 and Counter(x[0] for x in works.values()) == {"study":92, "print":48, "sketch":4, "scene":15}
assert not args.only or set(args.only) <= set(works)
# Last step in the same article, including the 1939 textbook inside the mill sequence.
last = {"v1-01":2,"v1-03":1,"v2-05":2,"v2-09":2,"v3-08":2,"v4-06":2,"v4-28":2,"v4-58":2,"v4-70":2}
sizes = r"""root=>{
 const issues=[],body=document.querySelector(root)
 if(!body)return ['absent '+root]
 const area=body.closest('#pages,.script-roll,#page')||body
 const box=area.getBoundingClientRect()
 const rail=[...document.querySelectorAll('.book-foot,.book-head,#reader,#pages,.transport,.script-roll,#folio,#mast')]
 for(const el of [...rail,body,...body.querySelectorAll('*:not(svg *)')]){
    const b=el.getBoundingClientRect(),cs=getComputedStyle(el)
    if(!b.width||!b.height||el.closest('svg')||cs.position==='absolute'||cs.visibility==='hidden')continue
    if(rail.includes(el)){
      if(b.left< -2||b.right>innerWidth+2||el.clientWidth+4<el.scrollWidth)
        issues.push(['frame',el.id||el.className,b.left,b.right,el.scrollWidth-el.clientWidth])
      continue
    }
    if(b.left<box.left-2||b.right>box.right+2||
      el.clientWidth&&el.scrollWidth>el.clientWidth+4&&!['auto','scroll'].includes(cs.overflowX)){
      issues.push([el.className||el.nodeName,el.textContent.slice(0,35),b.left,b.right,el.clientWidth,el.scrollWidth])
    }
    if(el.matches('.study button,.respond button,.sketch-to,.study-sources button')&&b.height<40.9){
      issues.push(['short control',el.className,el.innerText,b.height])
    }
 }
 return issues.slice(0,6)
}"""
def save(data):
    (out/(data["locale"]+".json")).write_text(json.dumps(data,ensure_ascii=False,indent=1),encoding="utf8")

def run(browser,lang):
    results = {"locale":lang, "html":signature, "viewport":[w,h], "mobile":not args.desktop,
               "browser":browser.version,"rows":[], "errors":[]}
    if args.engine=="webkit":
        results["engine"]="webkit"
    ctx = browser.new_context(is_mobile=not args.desktop,has_touch=not args.desktop,
        viewport={"width":w,"height":h},reduced_motion="reduce",offline=args.engine=="edge",
        locale={"zh":"zh-CN","en":"en-US","ja":"ja-JP"}[lang])
    if args.engine=="webkit":
        # Playwright's offline switch prevents even file:// documents
        # loading in Windows WebKit. Permit local files and embedded data only.
        def local_only(route):
            url=route.request.url
            if url.startswith(("file:","blob:","data:","about:")):
                route.continue_()
            else:
                results["errors"].append(["external",url[:145]])
                route.abort()
        ctx.route("**/*",local_only)
    if args.large:
        setup = json.dumps(dict(size=32, paper='night', dual=True, lang=lang))
        ctx.add_init_script("if(!localStorage.getItem('ink-woodcut.v3'))localStorage.setItem('ink-woodcut.v3',"+json.dumps(setup)+")")
        results['settings'] = json.loads(setup)
    page = ctx.new_page()
    page.set_default_timeout(9000 if args.engine=="webkit" else 5200)
    errors = results["errors"]
    def error(message):
        errors.append([work,step,str(message)[:480]])
    page.on("pageerror",error)
    page.on("request",lambda req:error(req.url[:110]) if req.url.startswith(("https:","http:")) else None)
    def photo(name):
        page.screenshot(path=out/f"{lang}-{work}-{name}.png",animations="disabled",scale="css",timeout=4000)
    def hit(button):
        if isinstance(button,str):
            button=page.locator(button).first
        if args.desktop:
            button.click()
        else:
            button.tap()
        rec["taps"]+=1
    def ready():
        page.evaluate("()=>document.fonts.ready")
        page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))")
    def layout(where,phase):
        bad=page.evaluate(sizes,where)
        if bad:
            errors.append([work,phase,bad])
            photo(phase)
    def go(location):
        if page.url.startswith("file:") and page.url.split("#")[-1]!=location:
            page.evaluate("path=>location.hash=path",location)
        else:
            page.goto(edition.as_uri()+"?lang="+lang+"#"+location,timeout=75000 if args.engine=="webkit" else 18000)
    def top(node):
        return node.evaluate("el=>el.getBoundingClientRect().top-el.closest('#pages,.script-roll').getBoundingClientRect().top")
    def check_return(target,y):
        ready()
        dy=round(abs(top(target)-y),2)
        rec.setdefault("returns",[]).append(dy)
        if dy>5:
            error("changed reading position by "+str(dy)+"px")
            photo(step+"-position")
    def check_map(where):
        if args.map=="skip" or args.map=="sample" and index%10:
            return
        y=top(where)
        hit("[data-tool=map]")
        page.wait_for_selector(".map-sheet")
        hit("#desk .close")
        page.wait_for_selector("#desk",state="detached")
        check_return(where,y)
        rec["map"]=True
        if args.desktop and w>=1280 and work in ("v2-23","v4-62"):
            # These scene choices change vertical position when the map takes a column.
            # A reader who scrolls the script beside it should keep the new position.
            roll=page.locator(".script-roll")
            roll.evaluate("el=>el.scrollTop=el.scrollHeight")
            ready()
            start=roll.evaluate("el=>el.scrollTop")
            assert start>100,("expected a scrollable script",start)
            hit("[data-tool=map]")
            page.wait_for_selector(".map-sheet")
            ready()
            roll.hover()
            page.mouse.wheel(0,-8000)
            page.wait_for_function("()=>document.querySelector('.script-roll').scrollTop<=1")
            ready()
            hit("#desk .close")
            page.wait_for_selector("#desk",state="detached")
            ready()
            end=roll.evaluate("el=>el.scrollTop")
            assert end<=1,("side-by-side scroll lost",start,end)
            rec["scrollBesideMap"]=True
    def interact(where):
        opts=where.locator('button[aria-pressed="false"]:not(:disabled):visible,button[aria-expanded="false"]:visible,.case-primary:visible')
        if opts.count():
            item=opts.first
            name=item.inner_text().strip()[:125]
            before=where.inner_text()
            hit(item)
            ready()
            rec["actions"].append([name,before!=where.inner_text()])
            return
        # A sheet such as the 1 September interview starts with every condition checked.
        selected=where.locator('[data-toggle][aria-pressed="true"]:not(:disabled):visible')
        if selected.count():
            item=selected.first
            before=where.inner_text()
            name=item.inner_text().strip()[:125]
            hit(item)
            ready()
            rec["actions"].append([name,before!=where.inner_text()])
            return
        slider=where.locator('input[type=range]:visible')
        if slider.count():
            slider=slider.first
            b=slider.bounding_box()
            before=where.inner_text()
            slider.scroll_into_view_if_needed()
            if args.desktop:slider.click(position={"x":b["width"]*.89,"y":b["height"]*.5})
            else:slider.tap(position={"x":b["width"]*.89,"y":b["height"]*.5})
            rec["taps"]+=1
            ready()
            rec["actions"].append(["range",before!=where.inner_text()])
    def read_at(index):
        page.wait_for_selector(f'.text-block[data-block="{index}"]',state="attached")
        ready()
        if args.large:
            assert page.locator('#reader[data-stock="night"][data-dual="true"]').count()==1
            assert page.locator('.bound').first.evaluate('el=>getComputedStyle(el).fontSize')=='32px'
        gap=top(page.locator(f'.text-block[data-block="{index}"]'))
        assert -6<=gap<min(75,h*.42),(index,gap)
    def check_origin():
        article=page.locator('#reader')
        expected={"zh":"原书题解","en":"Editors’ note in the book","ja":"原書の解題"}[lang]
        editors=article.locator('[data-text-origin="editors"]')
        starts_with_note=work in {"v4-25","v4-58"}
        if editors.count():
            assert editors.count()==1 and expected in editors.inner_text()
            rec["editorNote"]=True
            assert editors.evaluate("e=>e.scrollWidth<=e.clientWidth+1")
            assert editors.evaluate("e=>e.closest('section').dataset.block") == (
                "0" if starts_with_note else "6" if work=="v2-07" else str(article.locator(".text-block").count()-1))
        elif starts_with_note or work=="v2-07":
            raise AssertionError("Missing editor label for "+work)
        label=article.locator('.text-block[data-block="1"] [data-text-origin="author"]')
        assert label.count()==int(starts_with_note)
        if starts_with_note:
            assert "§ 2" in editors.inner_text()
            assert label.evaluate("e=>e.scrollWidth<=e.clientWidth+1")
        if starts_with_note or work=="v2-07":
            hit(".book-head .toc-btn")
            note_index=0 if starts_with_note else 6
            item=page.locator(f'.outline [data-contents-at="{note_index}"]')
            item.wait_for(state="visible")
            assert expected in item.locator("b").inner_text()
            hit(item)
            page.wait_for_selector('.outline',state="hidden")
            read_at(note_index)
            if note_index:
                assert article.locator(f'.text-block[data-block="{note_index-1}"]').evaluate(
                    'e=>e.getBoundingClientRect().bottom-e.closest("#pages").getBoundingClientRect().top')<=1
            if args.snap:photo("editors")
            if starts_with_note:
                hit(".book-head .toc-btn")
                item=page.locator('.outline [data-contents-at="1"]')
                item.wait_for(state="visible")
                assert item.locator("b").inner_text()=={"zh":"正文","en":"Text","ja":"本文"}[lang]
                hit(item)
                page.wait_for_selector('.outline',state="hidden")
                read_at(1)
                assert article.locator('.text-block[data-block="0"]').evaluate(
                    'e=>e.getBoundingClientRect().bottom-e.closest("#pages").getBoundingClientRect().top')<=1
                if args.snap:photo("text")
            rec["noteJump"]=True
    for index,work in enumerate(args.only or works):
        mode,url=works[work]
        step="start"
        rec={"id":work,"kind":mode,"actions":[],"taps":0}
        results["rows"].append(rec)
        base=len(errors)
        try:
            go(url)
            if mode=="scene":
                name,n=url.split("/")[1:]
                n=int(n)
                page.wait_for_selector('#film[data-scene="'+name+'"]')
                if work=="v1-02":
                    hit(".stops .stop:last-child")
                    page.wait_for_selector("#page .occasion-end")
                    ready()
                    layout("#page","chair")
                    hit("#page .inline-ref")
                    read_at(124)
                else:
                    for cue in range(n,last.get(work,n)+1):
                        if cue>n:
                            hit(".transport .forward")
                        page.wait_for_selector(f'.frame[data-step="{cue}"]')
                        ready()
                        if cue==n:
                            assert page.locator('.frame .occasion').count()==1,"missing opening"
                        if work=="v2-09" and cue==0:
                            receive=page.locator('.wire[data-received="false"]')
                            if receive.count():
                                hit(receive)
                                page.wait_for_selector('.wire[data-received="true"]')
                        panel=page.locator(".frame-body")
                        step=f"cue{cue}"
                        interact(panel)
                        layout(".frame-body",step)
                    step="map"
                    check_map(panel)
                    step="source"
                    if work in {"v4-06","v4-58"}:
                        step="scene-context"
                        note=page.locator('.frame-body .occasion-end ~ .inline-ref[data-book-intro]')
                        at=19 if work=="v4-06" else 0
                        assert note.count()==1 and int(note.get_attribute("data-book-intro"))==at
                        hit(note)
                        page.wait_for_selector(f'#reader[data-article="{work}"]')
                        read_at(at)
                        assert page.locator(f'[data-block="{at}"] [data-text-origin="editors"]').count()==1
                        page.go_back()
                        page.wait_for_selector(f'#film[data-scene="{name}"] .frame[data-step="{cue}"]')
                        ready()
                        rec["contextFromScene"]=True
                        step="source"
                    ref=page.locator('.frame-body .occasion-end + .inline-ref')
                    ref.wait_for()
                    target=int(ref.locator('span').last.inner_text().split()[-1])-1
                    hit(ref)
                    page.wait_for_selector(f'#reader[data-article="{work}"]')
                    read_at(target)
                rec["source"]=True
                rec["close"]=True
            else:
                page.wait_for_selector(f'#reader[data-article="{work}"]')
                sheet=".sketch" if mode=="sketch" else ".study"
                page.wait_for_selector(sheet+">summary",state="attached")
                if not page.locator(sheet+"[open]").count():
                    hit(".sketch-link" if mode=="sketch" else ".study>summary")
                page.wait_for_selector(sheet+"[open] .occasion-end")
                page.wait_for_selector(".book-foot [data-start-text]")
                ready()
                panel=page.locator(sheet)
                assert panel.locator(".occasion").count()==1
                assert panel.locator(".occasion-title").inner_text().strip()
                assert panel.locator(".occasion-end").inner_text().strip()
                assert not re.search(r"undefined|NaN|\[object Object\]|\ufffd|\|",panel.inner_text())
                rec["close"]=True
                layout(sheet,"start")
                if args.snap:photo("start")
                step="action"
                if mode=="print":
                    assert not panel.locator("button[aria-pressed],.case-primary,input").count()
                    assert panel.locator(".print-entry").count()>=2
                else:
                    interact(panel)
                    layout(sheet,"changed")
                step="map"
                check_map(panel)
                step="start-text"
                panel.locator(".occasion").evaluate("e=>e.scrollIntoView({block:'center'})")
                ready()
                if not page.locator(".book-foot [data-start-text]").count():
                    panel.evaluate("e=>e.scrollIntoView({block:'start'})")
                    ready()
                y=top(panel)
                hit(".book-foot [data-start-text]")
                page.wait_for_selector(".book-foot [data-cross-return]")
                read_at(1 if work in {"v4-25","v4-58"} else 0)
                if args.snap and work=="v4-25":photo("author")
                hit(".book-foot [data-cross-return]")
                page.wait_for_selector(".book-foot [data-start-text]")
                check_return(panel,y)
                rec["text"]=True
                step="source"
                refs=panel.locator(".sketch-to" if mode=="sketch" else "[data-source-line]")
                rec["links"]=[]
                assert refs.count()
                positions=range(refs.count()) if args.all_sources else [refs.count()-1 if mode=="sketch" else 0]
                for i in positions:
                    step="source-"+str(i)
                    ref=refs.nth(i)
                    ref.evaluate("el=>el.scrollIntoView({block:'center'})")
                    ready()
                    label=ref.inner_text()
                    target=int(re.search(r"§\s*(\d+)",label)[1])-1
                    expected=ref.get_attribute('data-cross-study') or work
                    if mode=="sketch":
                        other=re.search(r"([ⅠⅡⅢⅣ])\s*·\s*(\d+)\s*§",label)
                        if other:
                            expected="v"+str("ⅠⅡⅢⅣ".index(other[1])+1)+"-"+other[2].zfill(2)
                    else:
                        assert expected!=work or ref.get_attribute("data-source-line")==str(target),label
                    y=top(ref)
                    hit(ref)
                    page.wait_for_selector(f'#reader[data-article="{expected}"] .book-foot [data-cross-return]')
                    read_at(target)
                    rec["source"]=True
                    step="source-return-"+str(i)
                    hit(".book-foot [data-cross-return]")
                    page.wait_for_selector(".book-foot [data-cross-return]",state="detached")
                    check_return(ref,y)
                    rec["refocus"]=ref.evaluate("e=>e===document.activeElement")
                    if not rec["refocus"]:error("lost reference focus")
                    rec["links"].append([expected,target+1])
                    if args.snap and i==positions[0]:photo("return")
            step="origin"
            check_origin()
        except Exception as exc:
            error(exc)
            try:photo("error-"+step)
            except Exception:pass
        rec["ok"]=len(errors)==base
        if not rec["ok"]:
            print(lang,work,str(errors[base:])[:270],flush=True)
        if len(errors)>=args.stop:
            break
        if (index+1)%10==0:
            save(results)
            print("checked",lang,index+1,"issues",len(errors),flush=True)
    save(results)
    ctx.close()
    print(lang,len(results["rows"]),"titles,",sum(a["taps"] for a in results["rows"]),"taps,",len(errors),"issues",flush=True)
    return not errors and len(results["rows"])==len(args.only or works)

with sync_playwright() as pw:
    if args.engine=="webkit":
        browser=pw.webkit.launch(headless=True)
    else:
        browser=pw.chromium.launch(channel="msedge",headless=True,chromium_sandbox=True,args=["--disable-background-networking","--no-first-run"])
    try:
        ok=[run(browser,lc) for lc in args.langs]
    finally:
        browser.close()
assert signature==sha256(edition.read_bytes()).hexdigest(), "Reader changed during verification"
sys.exit(0 if all(ok) else 1)
