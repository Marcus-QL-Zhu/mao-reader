"""Reader ⇄ simulation round-trips, including actual scroll positions and notes."""
import interaction as ui
ui.errors=[]
ui.network=[]
from interaction import click,nav,expect,val,newpage,out,get_browser,sync_playwright

def run(p,k,w):
    def pause():
        p.evaluate("document.fonts.ready")
        p.wait_for_timeout(260)
    def hit(sel,i=0):
        click(p,sel,i)
    def wait(sel):
        p.wait_for_selector(sel)
        pause()
    def unveil(n):
        hit(f'[data-memory="{n}"]')
    def centre(sel):
        p.locator(sel).first.evaluate("e=>e.scrollIntoView({block:'center'})")
        pause()
    def photo(s):
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),s
        p.screenshot(path=out/f'{k}_{w}_text_{s}.png')
    nav(p,'read/v1-02/40','[data-memory="40"]')
    unveil(40)
    hit('[data-into="thread/lease/table"]')
    wait('.lamp-ledger')
    expect(p.locator('.back-book')).to_contain_text('41')
    hit('[data-purse=share]')
    hit('[data-ask]')
    hit('[data-knock]')
    wait('[data-outcome=old]')
    hit('.back-book button')
    wait('[data-block="40"].highlighted')
    assert 0<p.locator('[data-block="40"]').bounding_box()['y']<p.viewport_size['height']*.6
    unveil(40)
    wait('.margin-path blockquote')
    centre('[data-into="thread/lease/table"]')
    photo('record')
    hit('.margin-path:has([data-into="thread/lease/table"]) button',1)
    wait('.chart-sheet .cartography')
    p.keyboard.press('Escape')
    hit('.read-actions button',5)
    hit('#read-margins')
    assert not p.locator('.margin-trigger').count()
    assert val(p)['margins']==False
    p.keyboard.press('Escape')
    p.reload()
    wait('[data-block="40"]')
    assert not p.locator('.margin-trigger').count()
    hit('.read-actions button',5)
    hit('#read-margins')
    p.keyboard.press('Escape')
    unveil(53)
    hit('[data-into="thread/pond"]')
    wait('.chapter-pond')
    expect(p.locator('.back-book')).to_contain_text('54')
    hit('[data-offer="0"]')
    hit('.commit-turn')
    wait('.history-leaf')
    for by,remove,result in [(0,[],'over'),(0,[0],'misplaced'),(1,[2,3],'short'),(2,[],'delay'),(1,[2],'clear')]:
        hit(f'[data-bench="{by}"]')
        for i in remove:hit(f'[data-reach="{i}"]')
        if result=='clear':
            centre('.hearing-desk')
            photo('bill')
        hit('[data-seal-order]')
        wait(f'[data-ruling="{result}"]')
        if by==2:expect(p.locator('[data-reach="2"]')).to_be_disabled()
    centre('.order-result')
    photo('ruling')
    assert val(p)['trail']['hearing']=={'by':1,'bill':11,'sealed':True}
    quote='.history-leaf [data-extract="v1-02/94"]'
    centre(quote)
    before=p.locator(quote).bounding_box()['y']
    hit(quote)
    hit('.extract-foot .primary')
    wait('[data-block="94"].highlighted')
    hit('.go-back-strip')
    wait(quote)
    after=p.locator(quote).bounding_box()['y']
    print(k,'extract position',before,after,flush=True)
    assert abs(before-after)<32,(before,after)
    expect(p.locator('.back-book')).to_contain_text('54')
    hit('.back-book button')
    wait('[data-block="53"].highlighted')
    unveil(62)
    hit('[data-into="atlas/jun26/tang"]')
    wait('[data-epoch="jun26"]')
    expect(p.locator('.back-book')).to_contain_text('63')
    photo('atlas')
    p.go_back()
    wait('[data-block="62"].highlighted')
    nav(p,'thread/roll','.chapter-roll')
    assert not p.locator('.back-book').count()
    assert not ui.errors,ui.errors[:3]
    assert not ui.network,ui.network[:2]
    print('OK two-way reading, history and privacy',k,w,flush=True)

if __name__=='__main__':
    import sys
    with sync_playwright() as api:
        browser=get_browser(api)
        for k,locale,w,h in [('zh','zh-CN',1440,900),('en','en-US',390,844),('ja','ja-JP',768,1024)]:
            if sys.argv[1:] and k not in sys.argv[1:]:continue
            p=newpage(browser,locale,w,h)
            try:run(p,k,w)
            except Exception:
                print('Failed',p.url[-60:],ui.errors[:2],flush=True)
                p.screenshot(path=out/'margins-failure.png')
                raise
            finally:p.context.close()
        browser.close()
