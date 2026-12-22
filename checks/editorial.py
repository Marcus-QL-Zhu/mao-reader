"""Exercise the printable proof as a second, stand-alone, untrusted document."""
import interaction as ui
from interaction import nav,click,expect,out,newpage,get_browser,sync_playwright,val
from tempfile import TemporaryDirectory
from pathlib import Path
ui.errors=[]
ui.network=[]

examples={
 'zh':('这张租帖，明年还算数吗？','两户守约能挡住一次涨租。等到连碰头的地方都保不住，谁能替下一户守住这块田？','把田分下去以后，错分的人去哪里申诉？'),
 'en':('Will the lease hold next year?', 'Two families saw off a rent rise. Once their meeting place is gone, who will stand behind the next tenant?', 'If land changes hands in error, who hears the appeal?'),
 'ja':('来年もこの約束は守られるか','二軒で小作料の引き上げを止めた。集まる場所さえ失ったら、次の小作人の耕作権を誰が守れるだろう。','土地の分配を誤ったら、誰が訴えを聞くのか。')
}
def trial(p,lang,w):
    def hit(sel,i=0):click(p,sel,i)
    def wait(sel):
        p.wait_for_selector(sel)
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(160)
    title,body,question=examples[lang]
    nav(p,'thread/pond','.chapter-pond')
    hit('[data-offer="1"]')
    hit('.commit-turn')
    hit('[data-bench="1"]')
    hit('[data-reach="2"]')
    hit('[data-seal-order]')
    wait('[data-ruling="clear"]')
    secret='This paragraph is private. 不可带入报样'
    p.locator('textarea').fill(secret)
    nav(p,'thread/verdict','.chapter-verdict')
    hit('[data-offer="4"]')
    assert p.locator('.commit-turn').count()==0
    assert p.locator('[data-cite]').count()>=3
    p.locator('[data-cite]').last.click()
    hit('.commit-turn')
    wait('.proof-desk')
    expect(p.locator('.ink-proof .selected-proof')).to_contain_text('3')
    assert secret not in p.locator('.ink-proof').inner_text()
    hit('.choice-back button')
    hit('[data-offer="1"]')
    p.locator('.paper-title input').fill(title)
    p.locator('.travel-note textarea').first.fill(body)
    hit('.commit-turn')
    p.locator('.travel-note textarea').last.fill(question)
    wait('.ink-proof .press-postscript')
    assert p.locator('.press-source q').count()==2
    p.locator('.ink-proof').evaluate("e=>e.scrollIntoView({block:'center'})")
    p.wait_for_timeout(160)
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
    p.screenshot(path=out/f'{lang}_{w}_proof.png')
    p.reload()
    wait('.ink-proof .press-postscript')
    assert val(p)['trail']['notes']['headline']==title
    inject='<img src=x onerror="alert(1)"> & "</script><script>test</script>"'
    p.locator('.travel-note textarea').last.fill(question+' '+inject)
    with p.expect_download() as capture:hit('[data-save-press]')
    d=capture.value
    with TemporaryDirectory() as temp:
        file=Path(temp)/d.suggested_filename
        d.save_as(file)
        html=file.read_text(encoding='utf-8')
        assert secret not in html
        assert '<script' not in html and '<img' not in html
        z=p.context.new_page()
        z.on('request',lambda r:ui.network.append(r.url) if r.url.startswith('http') else None)
        z.on('pageerror',lambda e:ui.errors.append(str(e)))
        z.goto(file.as_uri())
        assert not z.locator('script,iframe,img,object,link,form,button').count()
        for text in [title,body,question,inject]:
            assert text in z.locator('.ink-proof').inner_text(),text
        assert z.locator('.ink-proof').evaluate("e=>getComputedStyle(e).borderTopStyle==='solid'")
        assert z.evaluate('document.documentElement.scrollWidth<=innerWidth+2')
        pdf=z.pdf(format="A4",print_background=True)
        assert len(pdf)>11000
        z.close()
    p.locator('.travel-note textarea').last.fill(question)
    hit('[data-next="verdict"]')
    wait('.trip-journal')
    expect(p.locator('.notes-road')).to_contain_text(question)
    with p.expect_download() as capture:hit('.journal .primary')
    notes=capture.value.path().read_text(encoding='utf-8')
    for text in [title,secret,body,question]: assert text in notes
    assert not ui.network and not ui.errors,(ui.network,ui.errors)
    print('OK',lang,w,'proof',len(html),'characters, private notes excluded, inert markup, PDF',len(pdf),'bytes, Markdown verified',flush=True)

if __name__=='__main__':
    import sys
    with sync_playwright() as api:
        browser=get_browser(api)
        for k,locale,w,h in [('zh','zh-CN',1440,900),('en','en-US',390,844),('ja','ja-JP',768,1024)]:
            if sys.argv[1:] and k not in sys.argv[1:]:continue
            p=newpage(browser,locale,w,h)
            try:trial(p,k,w)
            except Exception:
                print('Failure',p.url[-60:],ui.errors[:2],flush=True)
                p.screenshot(path=out/'proof-failure.png')
                raise
            finally:p.context.close()
        browser.close()
