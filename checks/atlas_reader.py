"""Real slide, hover and press on each date. Check the visible point and its record agree."""
import interaction as ui
from interaction import nav,click,expect,out,newpage,get_browser,sync_playwright
ui.errors=[]
ui.network=[]
def run(p,lang,w):
    def hit(sel):click(p,sel)
    def wait(sel):
        p.wait_for_selector(sel)
        p.evaluate("document.fonts.ready")
        p.wait_for_timeout(120)
    def photo(k,sel='.chart-comparison'):
        p.locator(sel).first.evaluate("e=>e.scrollIntoView({block:'center'})")
        p.wait_for_timeout(90)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        p.screenshot(path=out/f'{lang}_{w}_power_{k}.png')
    nav(p,'atlas/apr38','[data-epoch=apr38]')
    hit('.chart-switch .secondary')
    wait('.chart-comparison')
    expect(p.locator('.pair-voices button')).to_have_count(2)
    slide=p.locator('.split-slider')
    box=p.locator('.chart-comparison')
    box.evaluate("e=>e.scrollIntoView({block:'center'})")
    grip=p.locator('.chart-divider').bounding_box()
    bounds=box.bounding_box()
    x=grip['x']+1
    y=grip['y']+grip['height']*.43
    p.mouse.move(x,y)
    p.mouse.down()
    p.mouse.move(bounds['x']+bounds['width']*.19,y,steps=10)
    p.mouse.up()
    assert 16<=int(slide.input_value())<=22,slide.input_value()
    # May place label is now exposed; tapping it used to move the slider.
    hit('.chart-comparison [data-epoch=may38] [data-name=junction]')
    assert 16<=int(slide.input_value())<=22
    expect(p.locator('.chart-note-row span')).to_have_text('1938.05.21')
    expect(p.locator('.atlas-note h3')).to_contain_text('19')
    assert p.locator('[data-faction=junction] i').get_attribute('style')!=None
    photo('may')
    slide.press('End')
    expect(p.locator('.chart-note-row span')).to_have_text('1938.04.11')
    hit('[data-epoch=apr38] [data-name=junction]')
    expect(p.locator('[data-faction=junction]')).to_have_attribute('aria-pressed','true')
    slide.press('Home')
    expect(p.locator('.chart-note-row span')).to_have_text('1938.05.21')
    hit('[data-view=apr38]')
    expect(p.locator('.chart-note-row span')).to_have_text('1938.04.11')
    assert int(slide.input_value())==70
    photo('pair')
    hit('[data-period=jun26]')
    hit('.chart-switch .secondary')
    wait('[data-view=jan27]')
    hit('[data-view=jan27]')
    expect(p.locator('.chart-note-row span')).to_have_text('1927.01')
    expect(p.locator('[data-faction=tang]')).to_have_attribute('aria-pressed','true')
    photo('before')
    hit('[data-view=jun26]')
    expect(p.locator('.chart-note-row span')).to_have_text('1926.06')
    hit('.chart-switch .secondary')
    hit('[data-group=warlord]')
    assert p.locator('[data-pin=warlord]').count()>2
    assert p.locator('[data-pin]:not([data-pin=warlord])').count()==0
    photo('generals','.print-map')
    hit('[data-group=foreign]')
    assert p.locator('[data-pin=foreign]').count()>=3
    photo('foreign','.print-map')
    hit('[data-period=aug49]')
    wait('[data-epoch=aug49]')
    for point,date in [('people','31'),('river','23'),('ports','16'),('power','27')]:
        hit(f'[data-name={point}]')
        expect(p.locator('.atlas-note h3')).to_contain_text(date)
        expect(p.locator(f'[data-faction={point}]')).to_have_attribute('aria-pressed','true')
        assert p.locator('.atlas-note .source-link').count()>0
    photo('cities','.print-map')
    for point in ['people','river','ports','power']:
        assert p.locator(f'[data-name={point}]').count()>=1
    assert not ui.errors,ui.errors[:2]
    assert not ui.network,ui.network[:2]
    print('Atlas OK',lang,w,'drag, both dates and both regions, colour filters, city records',flush=True)
if __name__=='__main__':
    import sys
    with sync_playwright() as api:
        browser=get_browser(api)
        for k,locale,w,h in [('zh','zh-CN',1440,900),('en','en-US',390,844),('ja','ja-JP',320,736)]:
            if sys.argv[1:] and k not in sys.argv[1:]:continue
            p=newpage(browser,locale,w,h)
            try:run(p,k,w)
            except Exception:
                print('Failure',p.url[-70:],ui.errors[:2],flush=True)
                p.screenshot(path=out/'power-failure.png')
                raise
            finally:p.context.close()
        browser.close()
