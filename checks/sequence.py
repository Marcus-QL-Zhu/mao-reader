"""User-facing historical cases in the standalone edition. No contact with external sites."""
import interaction as flow
from interaction import click,nav,expect,val,newpage,out,get_browser,sync_playwright,Path
flow.errors=[]
flow.network=[]

def run(page,lang,width):
    p=page
    def hit(selector,i=0):click(p,selector,i)
    def wait(selector):p.wait_for_selector(selector)
    def stamp(k,selector=None):
        if selector:
            p.locator(selector).first.evaluate("e=>e.scrollIntoView({block:'center'})")
        else:p.evaluate('scrollTo(0,0)')
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(100)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),k
        assert p.evaluate("""()=>[...document.querySelectorAll('.political-key,.lamp-ledger,.evidence,.pull-evidence,.currency-link,.circulate,.field-tags,.note-journey,.chart-keys,.lamp-room,.law-tabs,.wire-debrief')].every(e=>e.scrollWidth<=e.clientWidth+3)"""),k
        p.screenshot(path=out/f'{lang}_{width}_journey_{k}.png')
    def pick(k):
        hit(f'[data-offer="{k}"]')
        wait('.response')
    def commit():
        hit('.commit-turn')
        wait('.history-leaf')
    def result(k):
        hit('[data-knock]')
        wait('[data-outcome='+k+']')
        assert val(p)['trail']['bargains']
    def select(k):hit(f'[data-purse="{k}"]')
    def next_(k):hit(f'[data-next="{k}"]')
    print('Lease trials',lang,width,flush=True)
    hit('[data-start]')
    pick(3)
    hit('[data-bargain]')
    wait('.lamp-ledger')
    stamp('table')
    result('seng')
    select('deposit')
    result('higher')
    select('appeal')
    result('seng')
    hit('[data-enforce="1"]')
    result('backed')
    if width>=1024:
        p.evaluate('scrollTo(0,140)')
        p.locator('.grain-drag').drag_to(p.locator('[data-purse=share]'))
        expect(p.locator('[data-purse=share]')).to_have_attribute('aria-pressed','true')
    else:select('share')
    result('chen')
    hit('[data-ask]')
    result('old')
    stamp('joint','.terms-result')
    hit('[data-self="1"]')
    result('farm')
    assert len(val(p)['trail']['bargains'])==7
    stamp('reclaim','.terms-result')
    p.reload()
    wait('[data-outcome=farm]')
    hit('[data-attempt="1"]')
    wait('[data-outcome=old]')
    commit()
    assert val(p)['trail']['bargains'][-1]['self']==False
    expect(p.locator('.lease-memory details summary')).to_contain_text('6')
    next_('lease')
    wait('.chapter-roll .memory-slip')
    assert p.locator('.memory-slip p').count()>=3
    pick(0)
    commit()
    print('Cloth note and institutions',flush=True)
    nav(p,'thread/loan','.chapter-loan')
    pick(2)
    commit()
    wait('[data-holder=none]')
    hit('[data-transfer="0"]')
    wait('[data-holder="0"]')
    hit('[data-transfer="reset"]')
    hit('[data-transfer="1"]')
    hit('[data-transfer="3"]')
    wait('[data-holder="3"]')
    hit('[data-transfer="reset"]')
    hit('[data-transfer="1"]')
    hit('[data-transfer="2"]')
    wait('[data-holder="2"]')
    stamp('cloth','.note-path')
    next_('loan')
    wait('.note-path.locked')
    assert val(p)['trail']['noteHolder']==2
    hit('[data-bank-door]')
    wait('.locked-response')
    assert val(p)['trail']['bankVisit']
    stamp('bank','.locked-response')
    stamp('events','.event-location')
    if width>800:
        hit('.event-location [data-name="nanking"]')
        wait('.response')
        assert val(p)['trail']['opened']['raid']==[0]
    else:pick(0)
    pick(1);pick(2)
    commit()
    next_('raid')
    wait('.chapter-base')
    pick(2)
    commit()
    wait('.law-tabs')
    assert p.locator('.field-group.seized').count()==3
    hit('[data-statute="1"]')
    assert p.locator('.field-group.seized').count()==2
    hit('[data-field="2"]')
    stamp('fields','.land-case')
    print('Reader trail and evidence',flush=True)
    nav(p,'scene/practice/0','.story-practice')
    for i in [0,2,1]:
        hit('.questions button',i)
        if i==1:p.locator('[data-line=revise]').fill('Compare 夜学の費用')
        hit('.scene-next .primary')
    wait('.recap')
    expect(p.locator('.thinking-step').nth(1)).to_contain_text('Compare 夜学の費用')
    p.locator('.scene-memo textarea').fill('Night school · 夜学')
    hit('.onward-station a')
    wait('.story-bertram')
    for i in range(2):hit('.scene-next .primary')
    hit('.questions button',0)
    policy={'zh':'不加侮辱','en':'neither humiliate','ja':'侮辱も'}[lang]
    news={'zh':'瞒不了','en':'cannot be hidden','ja':'ごまかせる'}[lang]
    sel='.reporters-book [data-extract="v2-05/25"] q'
    expect(p.locator(sel)).to_contain_text(policy)
    hit('.questions button',1)
    expect(p.locator(sel)).to_contain_text(news)
    hit('.scene-next .primary')
    wait('.recap')
    q=p.locator('.into-book [data-extract="v2-05/25"] q')
    expect(q.first).to_contain_text(news)
    expect(q.last).to_contain_text(policy)
    hit('.onward-station a')
    wait('.story-war')
    hit('.questions button',1)
    hit('.scene-next .primary')
    hit('.questions button',0)
    hit('.predict button',0)
    hit('.scene-next .primary')
    hit('.scene-next .primary')
    wait('.wire-debrief')
    assert p.locator('.wire-debrief button').count()==3
    stamp('unopened','.wire-debrief')
    hit('.wire-debrief button')
    hit('[data-unfold]')
    hit('.scene-next .primary')
    hit('[data-unfold]')
    hit('.scene-next .primary')
    hit('[data-phase="2"]');hit('[data-phase="1"]')
    hit('[data-later]')
    hit('.scene-next .primary')
    wait('.wire-debrief')
    assert p.locator('.wire-debrief button').count()==0
    assert val(p)['stories']['war']['choices']['wire']==3
    stamp('archive','.wire-debrief')
    nav(p,'thread/verdict','.chapter-verdict')
    expect(p.locator('.notes-road')).to_contain_text('Night school · 夜学')
    pick(4)
    options=p.locator('.pull-evidence select option').all_inner_texts()
    for i in range(len(options)):
        p.locator('.pull-evidence select').select_option(str(i))
        if 'Night school · 夜学' in p.locator('.pull-evidence>div').inner_text():break
    p.locator('[data-cite]').filter(has_text='Night school · 夜学').first.click()
    commit()
    expect(p.locator('.selected-proof')).to_contain_text('Night school · 夜学')
    print('Colour layers and notes',flush=True)
    for when,groups in [('jun26',['warlord','foreign','national']),('apr38',['communist','resistance','foreign'])]:
        nav(p,'atlas/'+when,'[data-epoch='+when+']')
        keys=p.locator('[data-faction]').count()
        for group in groups:
            hit('[data-group='+group+']')
            expect(p.locator('[data-group='+group+']')).to_have_attribute('aria-pressed','true')
            assert 0<p.locator('[data-faction]').count()<keys
            if group=='resistance':
                chips=p.locator('[data-faction] i').evaluate_all("els=>els.map(el=>el.style.backgroundColor.match(/[0-9]+/g).map(Number))")
                assert len({tuple(c) for c in chips})>1 and all(r>b*1.7 and r>g*1.7 for r,g,b in chips)
                hit('.chart-switch .secondary')
                p.locator('.split-slider').press('Home')
                for i in range(47):p.locator('.split-slider').press('ArrowRight')
                stamp('overlay','.chart-comparison')
                hit('.chart-switch .secondary')
            stamp(group+'-'+when,'.political-key')
        hit('[data-group=all]')
        assert p.locator('[data-faction]').count()==keys
    assert not flow.errors,flow.errors[:3]
    assert not flow.network,flow.network[:2]
    print('OK',lang,width,flush=True)

if __name__=='__main__':
    import sys,traceback
    configs=[('zh','zh-CN',1440,900),('en','en-US',390,844),('ja','ja-JP',768,1024)]
    with sync_playwright() as api:
        browser=get_browser(api)
        for k,locale,w,h in configs:
            if sys.argv[1:] and k not in sys.argv[1:]:continue
            p=newpage(browser,locale,w,h)
            try:run(p,k,w)
            except Exception:
                print('Failed at',p.url[-70:],flow.errors[:2],flush=True)
                p.screenshot(path=out/'seq-failure.png')
                raise
            finally:p.context.close()
        browser.close()
