"""Test the local review book and its deep links without external requests."""
from pathlib import Path
from hashlib import sha256
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
page_path=root/'review/reading/index.html'
out=root/'.cache/woodcut/review'
out.mkdir(parents=True,exist_ok=True)
result={'html':sha256(page_path.read_bytes()).hexdigest(),'errors':[],'runs':[]}
def run(browser,w,h):
    mobile=w<1000
    ctx=browser.new_context(viewport=dict(width=w,height=h),offline=True,locale='zh-CN',reduced_motion="reduce",
          is_mobile=mobile,has_touch=mobile,device_scale_factor=2 if mobile else 1)
    p=ctx.new_page()
    p.set_default_timeout(7200)
    p.on('pageerror',lambda e:result['errors'].append(str(e)[:240]))
    p.on('requestfailed',lambda r:result['errors'].append(r.url[:150]))
    def press(which):
        el=p.locator(which)
        if mobile:el.tap()
        else:el.click()
    def visit(which,expected,language):
        print(w, which, language, flush=True)
        link=p.locator(which)
        link.evaluate("el=>el.scrollIntoView({block:'center'})")
        was=link.bounding_box()['y']
        filters=p.evaluate("()=>['q','vol','grade'].map(id=>document.getElementById(id).value)")
        open_ids=p.locator('article:has(details[open])').evaluate_all('els=>els.map(e=>e.id)')
        press(which)
        p.wait_for_selector(expected)
        assert p.locator('#folio').get_attribute('lang').startswith(language)
        p.go_back()
        try:
            p.wait_for_function("sel=>document.querySelector(sel)===document.activeElement",arg=which)
        except Exception:
            print(p.evaluate("()=>[location.hash,history.state?.reviewPin,document.activeElement?.tagName,document.activeElement?.closest('article')?.id]"))
            raise
        assert abs(was-link.bounding_box()['y'])<=2, (w,which,was,link.bounding_box()['y'])
        assert filters==p.evaluate("()=>['q','vol','grade'].map(id=>document.getElementById(id).value)")
        assert open_ids==p.locator('article:has(details[open])').evaluate_all('els=>els.map(e=>e.id)')
        assert p.locator('html').get_attribute('lang').startswith(language)
    def total(n):
        assert p.locator('article:visible').count()==n,(w,n,p.locator('#status').inner_text())
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
    def snap(name):
        p.screenshot(path=out/f'{name}-{w}.png',scale='css',animations='disabled')
    p.goto(page_path.as_uri()+'#v3-19')
    total(159)
    p.wait_for_selector('#v3-19 .reading')
    snap('opened')
    # Everyone can enter in their own language even if the browser is set to Chinese.
    for lang,guide in [('ja','ja'),('en','en'),('zh','index')]:
        p.goto(page_path.as_uri()+'?lang='+lang+'#v4-12')
        p.wait_for_selector('#v4-12 .reading[lang='+lang+']')
        total(159)
        assert p.locator('html').get_attribute('lang').startswith(lang)
        assert p.locator('.mast a').get_attribute('href').endswith('history/'+guide+'.html')
        assert p.locator('#v4-12 summary b').inner_text()==p.locator('#v4-12 h2').inner_text()
        assert p.locator('#v4-12 .edit').get_attribute('lang')==lang
        p.locator('#v4-12').evaluate("e=>e.scrollIntoView({block:'start'})")
        snap('article-'+lang)
        p.evaluate('window.scrollTo(0,0)')
        snap('filters-'+lang)
        press('#language button:nth-child(1)')
    p.goto(page_path.as_uri()+'?lang=zh#v3-19')
    p.wait_for_selector('#v3-19 .reading')
    for i,n in enumerate([48,35,57,4,15],1):
        press(f'#modes button:nth-child({i})')
        total(n)
    press('#clear')
    p.select_option('#grade','three')
    total(5)
    p.select_option('#vol','3')
    total(2)
    p.fill('#q','Zhang')
    total(1)
    # Retain filters as well as the position of a language change inside a long list.
    switch=p.locator('#v3-19 .deck button:nth-child(2)')
    switch.evaluate("b=>b.scrollIntoView({block:'center'})")
    was=switch.bounding_box()['y']
    press('#v3-19 .deck button:nth-child(2)')
    assert abs(was-switch.bounding_box()['y'])<=2,(w,'switch position')
    assert p.locator('#vol').input_value()=='3' and p.locator('#grade').input_value()=='three'
    assert p.locator('#q').input_value()=='Zhang'
    total(1)
    p.wait_for_selector('#v3-19 .reading[lang=en]')
    assert p.locator('#v3-19 .open').get_attribute('href').endswith('?lang=en&study=v3-19#read/v3-19/0')
    visit('#v3-19 .open','#reader[data-article="v3-19"] .study[open] .print-entry','en')
    total(1)
    visit('#v3-19 .refs a:first-of-type','#reader[data-article="v3-19"] [data-block="10"].located','en')
    total(1)
    press('#clear')
    total(159)
    # Display every feedback card in all three languages, including the longest titles.
    p.evaluate("document.querySelectorAll('details').forEach(x=>x.open=true)")
    p.wait_for_function("document.querySelectorAll('.reading').length===318")
    for i,lc in enumerate(('zh','en','ja'),1):
        p.locator('#v1-01 .deck button').nth(i-1).evaluate('e=>e.click()')
        stats=p.evaluate(r"""lc=>{
          const rows=[...document.querySelectorAll('article')], failures=[]
          const items=JSON.parse(document.querySelector('#evidence').textContent).data
          if(!document.documentElement.lang.startsWith(lc))failures.push(['document',lc])
          const i=['zh','en','ja'].indexOf(lc)
          const labels=['这篇文章写给谁','Who was Mao addressing?','誰に向けて書いたのか']
          if(document.querySelector('h1').textContent!==labels[i])failures.push(['title',lc])
          for(const el of document.querySelectorAll('header,header button,nav button,main>.tool,.top,footer')){
            if(el.scrollWidth>el.clientWidth+2)failures.push([el.nodeName,el.className,lc])
          }
          for(const row of rows){
            const item=items.find(x=>x.id===row.id)
            for(const [selector,text] of [['summary b',item.titles[i]],['.problem',item.problem[i]],['.edit',item.edit[i]],['.finding',item.reviews[i].finding],['.verdict p',item.reviews[i].fix]]){
              if(row.querySelector(selector)?.textContent!==text)failures.push([row.id,selector,lc])
            }
            const before=row.querySelector('.previous[lang="'+lc+'"]')
            const now=row.querySelector('.reading[lang="'+lc+'"]')
            if(!before?.innerText || !now?.innerText || before.innerText===now.innerText ||
               !row.querySelector('.change-count')?.innerText)failures.push([row.id,'revision'])
            if(!row.querySelector('h2[lang="'+lc+'"]')||row.innerText.includes('undefined'))failures.push([row.id,'language'])
            for(const el of row.querySelectorAll('a,button,p,section,.sheet,.deck,summary,h2,h3')){
              if(el.clientWidth&&el.scrollWidth>el.clientWidth+2)failures.push([row.id,el.tagName,el.innerText.slice(0,20)])
              if(el.matches('a,button')&&el.getBoundingClientRect().height<40)failures.push([row.id,'small'])
              if(el.matches('a')&&!el.getAttribute('href').includes('lang='+lc))failures.push([row.id,'link'])
            }
          }
          return failures.slice(0,10)
        }""",lc)
        assert not stats,(w,lc,stats)
    p.goto('about:blank')
    for k,(work,lc,sel) in enumerate([
       ('v3-19','en','#reader[data-article="v3-19"] .study[open] .print-entry'),
       ('v4-50','ja','#reader[data-article="v4-50"] .study[open] .treaty-desk'),
       ('v4-45','zh','#reader[data-article="v4-45"] .sketch[open] .occasion-end'),
       ('v1-01','zh','#film[data-scene="mill"] .occasion')]):
        p.goto(page_path.as_uri()+'#'+work)
        press('#'+work+' .deck button:nth-child('+str(['zh','en','ja'].index(lc)+1)+')')
        visit('#'+work+' .open',sel,lc)
        total(159)
    result['runs'].append(dict(width=w,height=h,records=477,deep_links=4,round_trips=6,locales=['zh','en','ja'],localized_decisions=477))
    ctx.close()
with sync_playwright() as pw:
    edge=pw.chromium.launch(channel='msedge',headless=True,chromium_sandbox=True,args=['--no-first-run','--disable-background-networking'])
    result['edge']=edge.version
    try:
        for w,h in [(320,568),(390,844),(1280,860)]:
            run(edge,w,h)
            print(w,'ok',flush=True)
    finally:
        edge.close()
        (out/'review.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),'utf8')
assert not result['errors'],result['errors'][:5]
