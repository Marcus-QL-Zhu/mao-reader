"""Functional checks for the isolated chapter, using only local files in a fresh profile."""
from pathlib import Path
from pilot import create,save
import json
import sys
def click(p,selector,n=0):
    p.locator(selector).nth(n).click(timeout=3500)
def verify(p,selector):
    assert p.locator(selector).first.is_visible(),(selector,p.url)
def spot(p):
    return p.evaluate("""()=>{const r=document.querySelector('.well'),y=r.getBoundingClientRect().top;let e=[...r.querySelectorAll('[data-line]')].find(n=>n.getBoundingClientRect().bottom>y+3);if (!e)return [null,0,r.scrollTop];let b=e.getBoundingClientRect();return [+e.dataset.line,Math.round(b.top-y),r.scrollTop]}""")
def match(p,n,offset=0):
    a=spot(p)
    assert a[0]==n and abs(a[1]-offset)<6,(a,n,offset)
def jump(p,n,dy=-42):
    p.evaluate("""([n,y])=>{let q=document.querySelector('.well'); q.scrollTop+=q.querySelector('[data-line="'+n+'"]').getBoundingClientRect().top-q.getBoundingClientRect().top-y}""",[n,dy])
    p.wait_for_timeout(75)
def assert_text(p,k):
    raw=json.loads(Path('public/texts/'+k+'1.json').read_text(encoding='utf-8'))['v1-02']
    expected=[x[1] if k=='zh' else x for x in raw]
    shown=p.locator('.block .original, .block h2').all_text_contents()
    for i,(x,y) in enumerate(zip(shown,expected)):
        assert x==y,(k,i,x[:34],y[:34])
    assert len(shown)==len(expected)==125
def no_overflow(p,wh,lang,stage):
    errs=p.evaluate("""()=>[...document.querySelectorAll('.app,.top,.desk,.spine,.well,.side-content,.primary,.tabs,.mobile-bar,.utility,.foot,.hero,.variation,.decision,.ledger,.edition-caption,.languages,.controls,.reading-tools,.map-top,.dates,.side-content,.key-strip,.map')].filter(x=>x.clientWidth>0&&x.scrollWidth-x.clientWidth>2).map(x=>[x.className,x.clientWidth,x.scrollWidth])""")
    if errs:print('OVERFLOW',wh,lang,stage,errs,flush=True)
    return len(errs)
def layout(browser):
    failures=0
    for lang in ['en','ja','zh']:
        c,p,errors=create(browser,1440,900,lang)
        for w,h in [(1440,900),(1280,720),(1130,856),(1080,740),(1024,768),(864,600),(820,1060),(768,970),(660,860),(568,320),(430,932),(390,844),(375,812),(360,780),(320,640)]:
            p.set_viewport_size({'width':w,'height':h})
            for step in range(1,5):
                if step==2:p.evaluate("document.querySelector('[data-use=share]').click()")
                p.wait_for_timeout(50)
                failures+=no_overflow(p,w,lang,step)
                if step<4:
                    p.evaluate("document.querySelector('.primary').click()")
                    p.wait_for_timeout(40)
            if p.locator('.side').is_visible():
                p.evaluate("document.querySelector('.side .tabs button:first-child').click()")
                p.wait_for_timeout(40)
                failures+=no_overflow(p,w,lang,'folded')
                p.evaluate("document.querySelector('.tabs.compact button').click()")
                p.wait_for_timeout(40)
            p.evaluate("document.querySelector('.sequence nav button').click()")
            p.wait_for_timeout(50)
        print('Layout',lang,errors,flush=True)
        assert not errors
        c.close()
    assert not failures,failures
    print('PASS 45 viewports and locales × 4 scenes, folded tools, no horizontal clipping')
def all_routes(browser):
    ctx,p,errors=create(browser,1440,900,'zh')
    click(p,'.ledger .switch button',1)
    assert p.locator('.sack.rent').count()==5 and p.locator('.sack.spare').count()==0
    click(p,'.ledger .switch button')
    assert p.locator('.sack.rent').count()==4
    click(p,'.route-toggle')
    assert p.locator('.route li').count()==5
    click(p,'.route-toggle')
    click(p,'.primary')
    verify(p,'.people')
    click(p,'.primary')
    assert p.url.endswith('#2')
    assert p.locator('[data-use]').count()==4
    for choice,cases in [
      ('keep',[(0,'阿生接','无从算起'),(1,'租谷加','0 袋')]),
      ('deposit',[(1,'租谷加','0 袋'),(0,'阿生接','无从算起')]),
      ('appeal',[(0,'阿生接','无从算起'),(1,'县里保','1 袋')]),
      ('share',[(0,'陈婶','无从算起'),(1,'仍交四袋','1 袋'),(2,'自己种','无从算起')])
    ]:
        click(p,'[data-use='+choice+']')
        click(p,'.primary')
        verify(p,'.answer')
        title=p.locator('.verdict h2')
        assert cases[0][1] in title.inner_text()
        for n,item,left in cases:
            click(p,'.alternates button',n)
            assert item in title.inner_text(),(n,title.inner_text())
            assert item in p.locator('.identity').inner_text()
            assert left in p.locator('.verdict dd').last.inner_text()
            assert p.locator('.alternates button').nth(cases[0][0]).locator('small').count()==1
        click(p,'.primary')
        verify(p,'.excerpt')
        assert p.locator('.original mark').count()==1
        if choice!='share':
            click(p,'.primary')
    assert '失业' in p.locator('.original mark').inner_text()
    click(p,'.side .tabs button',2)
    p.locator('textarea').fill('一袋粮\n会有人来接吗')
    click(p,'.languages button',2)
    assert p.locator('textarea').input_value()=='一袋粮\n会有人来接吗'
    with p.expect_download() as info:click(p,'.notes button.text-link')
    assert '一袋粮' in Path(info.value.path()).read_text(encoding='utf-8')
    p.reload()
    p.wait_for_selector('.excerpt')
    click(p,'.side .tabs button',2)
    assert p.locator('textarea').input_value()=='一袋粮\n会有人来接吗'
    click(p,'.previous')
    assert p.locator('.alternates button').last.get_attribute('aria-pressed')=='true'
    click(p,'.primary')
    click(p,'.languages button',0)
    click(p,'.audio')
    p.wait_for_selector('.audio[aria-pressed=true]')
    click(p,'.audio')
    assert p.locator('.audio').get_attribute('aria-pressed')=='false'
    print('PASS 4 decisions, 6 endings, 9 comparisons, language changes, local notes, download, reload, sound')
    assert not errors,errors
    ctx.close()
def reading(browser,w,h,lang):
    ctx,p,errors=create(browser,w,h,lang)
    mobile=w<864
    top='.mobile-bar ' if mobile else '.side '
    click(p,'.previous')
    verify(p,'.excerpt')
    assert p.locator('.block').count()==2
    click(p,'.reading-tools .switch button',1)
    verify(p,'.full')
    p.wait_for_timeout(200)
    match(p,39,18)
    assert_text(p,lang)
    jump(p,39,-100)
    a=spot(p)
    match(p,39,-100)
    if mobile:
        click(p,top+'.tabs button')
    verify(p,'.map')
    assert spot(p)==a,(a,spot(p))
    for n in (0,1,2,3):
        click(p,'.dates button',n)
        assert spot(p)==a and p.url.endswith('#4')
    click(p,'.map-top .switch button',1)
    click(p,'.chart-tools button')
    click(p,'.chart-layers button')
    click(p,'.chart-tools button',2)
    click(p,'.dates button',0)
    assert p.locator('.print-map').get_attribute('data-epoch')=='jun26'
    assert spot(p)==a
    click(p,'.map-top .switch button')
    click(p,top+'.tabs button',1)
    click(p,'.people section button',2)
    click(p,top+'.tabs button',2)
    p.locator('textarea').fill('same paragraph')
    click(p,top+'.tabs button',3)
    click(p,top+'.tabs button',0)
    assert spot(p)==a,(a,spot(p))
    click(p,top+'.tabs button',0)
    assert not p.locator('.side').is_visible()
    b=spot(p)
    assert a[0]==b[0],(a,b)
    click(p,('.mobile-bar' if mobile else '.utility')+' .tabs button')
    p.wait_for_timeout(120)
    assert spot(p)[0]==39,(a,b,spot(p))
    click(p,'.font-tools button',1)
    assert spot(p)[0]==39
    click(p,'.font-tools button',0)
    for i,k in enumerate(('zh','en','ja')):
        click(p,'.languages button',i)
        p.wait_for_timeout(90)
        assert_text(p,k)
        assert spot(p)[0]==39,('lang',k,spot(p))
    if mobile:click(p,'.mobile-bar .tabs button')
    jump(p,62)
    old=spot(p)
    p.reload()
    p.wait_for_selector('.full')
    p.evaluate('document.fonts.ready')
    p.wait_for_timeout(180)
    print('Reload spot',old,spot(p))
    assert spot(p)[0]==62,(old,spot(p))
    click(p,'.utility button.text-link',-1)
    verify(p,'.chapter-list')
    p.locator('.chapter-list select').select_option('60')
    p.wait_for_timeout(80)
    match(p,60,18)
    click(p,'.primary')
    verify(p,'.excerpt')
    click(p,'.reading-tools > button.text-link',0)
    assert p.locator('.paired').count()==2
    click(p,'.reading-tools > button.text-link',0)
    p.locator('.well').evaluate('x=>x.scrollTop=240')
    p.wait_for_timeout(75)
    if not p.locator('.side').is_visible():click(p,top+'.tabs button')
    before=spot(p)
    click(p,'.dates button',3)
    click(p,'.dispatch button')
    verify(p,'.full')
    match(p,1,18)
    click(p,'[data-line="1"] .ref')
    match(p,97,18)
    click(p,'.utility button',0)
    match(p,1,18)
    click(p,'.utility button',0)
    verify(p,'.excerpt')
    assert spot(p)==before,('back',before,spot(p))
    click(p,'.map-top .switch button',1)
    click(p,'.reader-actions button',1)
    verify(p,'.river-map')
    assert p.locator('.dates button[aria-pressed=true]').inner_text()=='1927.01'
    click(p,'.primary')
    verify(p,'.negotiation')
    if mobile:
        click(p,'.mobile-bar .route-btn')
        click(p,'.sequence nav button',0)
    else:click(p,'.sequence nav button',0)
    verify(p,'.opening')
    assert not p.locator('dialog,[role=dialog]').count()
    assert not errors,errors
    print('PASS reading, both maps, tool switches, translations, all 125 blocks, position, return',w,lang)
    ctx.close()
def run(browser,args):
    phase=args[0] if args else 'all'
    if phase in ('all','story'):all_routes(browser)
    if phase in ('all','read'):
        for w,h,lang in [(1440,900,'zh'),(390,844,'ja'),(1280,780,'en')]:reading(browser,w,h,lang)
    if phase in ('all','layout'):layout(browser)
