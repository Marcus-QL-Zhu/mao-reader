"""End-to-end regression checks with a fresh, offline Edge profile, no user data."""
from look import *
from playwright.sync_api import expect
from tempfile import TemporaryDirectory

key='before-the-ink.v1'
articles={'hunan':('v1-02',5),'practice':('v1-17',3),'bertram':('v2-05',3),'war':('v2-09',3),'yanan':('v3-08',3),'chongqing':('v4-06',3)}
def log(*msg):
    print(*msg,flush=True)
def val(page):
    return page.evaluate('k=>JSON.parse(localStorage.getItem(k))',key)
def newpage(browser,lang='zh-CN',width=1400,height=900,flat=False):
    context=browser.new_context(viewport={'width':width,'height':height},locale=lang,reduced_motion='reduce',accept_downloads=True)
    context.set_offline(True)
    if flat:context.add_init_script("const originalGet=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(type,...a){return type.startsWith('webgl')?null:originalGet.call(this,type,...a)}")
    page=context.new_page()
    page.on('pageerror',lambda e:errors.append(str(e)[:300]))
    page.on('console',lambda m:errors.append(m.text[:240]) if m.type=='error' else None)
    page.on('request',lambda r:network.append(r.url[:110]) if r.url.startswith('http') else None)
    page.set_default_timeout(8000)
    page.goto(fileurl(),wait_until='domcontentloaded',timeout=25000)
    page.wait_for_selector('main')
    return page
def nav(p,url,sel):
    p.evaluate("h=>location.hash=h",url)
    p.wait_for_selector(sel)
    p.evaluate('document.fonts.ready')
    p.wait_for_timeout(80)
def click(p,sel,i=0):
    p.locator(sel).nth(i).click()
def bed(p):
    p.wait_for_timeout(500)
def scene(p):
    assert p.locator(".time-item").count()==6
    click(p,'.pager button',1)
    expect(p.locator('.hero')).to_have_class('hero hero-practice')
    p.keyboard.press('ArrowLeft')
    expect(p.locator('.hero')).to_have_class('hero hero-hunan')
    click(p,'.hero .primary')
    expect(p.locator('.gates button')).to_have_count(3)
    click(p,'.hotspots button')
    expect(p.locator('.rice-result')).to_contain_text('20')
    click(p,'.rice-price button',2)
    expect(p.locator('.rice-result')).to_contain_text('30')
    p.locator('.ledger input').first.press('Home')
    expect(p.locator('.account b').last).to_have_text('85')
    expect(p.locator('.rice-result')).to_contain_text('75')
    nav(p,'journal','.journal .answer')
    expect(p.locator('.journal .answer').first).to_contain_text('卖粮收入 75')
    nav(p,'scene/hunan/1','.ledger')
    p.locator('.ledger input').first.press('End')
    expect(p.locator('.account b').last).to_have_text('25')
    expect(p.locator('.rice-result')).to_contain_text('105')
    click(p,'.scene-toolbar .quiet:last-child')
    p.wait_for_selector('.map-point')
    p.go_back()
    p.wait_for_selector('.ledger')
    expect(p.locator('.rice-result')).to_contain_text('105')
    log('Pass: village hotspots, rice cost, saved scene and atlas return')
    for name,(aid,n) in articles.items():
        nav(p,'scene/'+name+'/0','.story-'+name+' .chapter-cite')
        for i in range(n):
            now=p.locator('.scene-steps button.now')
            expect(now).to_have_text(str(i+1).zfill(2))
            assert p.locator('.scene-frame img').first.evaluate('(n)=>n.complete && n.naturalWidth>0')
            if p.locator('.questions button').count():
                click(p,'.questions button')
                expect(p.locator('.reply')).to_be_visible()
                click(p,'.questions button',-1)
                expect(p.locator('.reply')).to_be_visible()
            if p.locator('.phases').count():
                click(p,'.phases button',2)
                click(p,'.phases .link-line')
                expect(p.locator('.after')).to_contain_text('1945')
            if p.locator('.clauses').count():
                for j in (0,3,5):click(p,'.clauses .cluster button',j)
                assert p.locator('.clauses .link-line').count()==3
            click(p,'.chapter-cite summary')
            expect(p.locator('.chapter-cite .quote-link').first).to_be_visible()
            assert len(p.locator('.chapter-cite .quote-link').first.inner_text())>15
            click(p,'.scene-next .primary')
        p.wait_for_selector('.recap')
        p.locator('.scene-memo textarea').fill('Test '+name+' 读書')
        click(p,'.scene-next .primary')
        p.wait_for_selector('.reader .primer-invite')
        assert '/'+aid+'/' in p.url
        assert val(p)['stories'][name]['memo']=='Test '+name+' 读書'
    log('Pass: 20 scenes in 6 works, choices, evidence links, writing, further reading')
def reader(p):
    nav(p,'read/v1-02/38','.reader [data-block="38"].highlighted')
    bed(p)
    row=p.locator('[data-block="38"]')
    long=p.locator('[data-block="56"] .para').first
    unbroken=long.text_content()
    assert long.locator('.reading-part').count()>=5
    click(p,'.read-actions button',5)
    click(p,'#read-breaks')
    expect(long.locator('.reading-part')).to_have_count(0)
    assert not val(p)['breaks'] and long.text_content()==unbroken
    click(p,'#read-breaks')
    click(p,'dialog header button')
    assert long.text_content()==unbroken
    log('Pass: optional spacing leaves every character of a long paragraph unchanged')
    assert 40<=row.bounding_box()['y']<=140,row.bounding_box()
    click(p,'.read-actions button',3)
    expect(row.locator('.para')).to_have_count(2)
    bed(p)
    assert 40<=row.bounding_box()['y']<=140,row.bounding_box()
    click(p,'.read-actions button',5)
    p.locator('#read-lang').select_option('ja')
    click(p,'.read-settings .skin',2)
    click(p,'.read-settings .cluster .icon',1)
    click(p,'dialog header button')
    expect(p.locator('html')).to_have_attribute('lang','ja-JP')
    expect(row.locator('.para').first).to_have_attribute('lang','ja-JP')
    assert 'paper-night' in p.locator('.reader').get_attribute('class') and val(p)['size']==22
    bed(p)
    assert 40<=row.bounding_box()['y']<=140,row.bounding_box()
    assert val(p)['spots']['v1-02']['line']==38,val(p)['spots']['v1-02']
    click(p,'[data-block="38"] .side-note')
    p.locator('.note-edit textarea').fill('核对原文と English 原注')
    click(p,'.note-edit .secondary')
    expect(row.locator('.note-preview')).to_have_text('核对原文と English 原注')
    click(p,'.read-actions button',3)
    click(p,'.read-actions button',5)
    p.locator('#read-lang').select_option('zh')
    click(p,'.read-settings .skin',0)
    click(p,'dialog header button')
    click(p,'.read-actions button',1)
    p.locator('.in-search input').fill('祠堂')
    p.wait_for_selector('.in-search button')
    dest=int(p.locator('.in-search button b').first.inner_text().split()[1])-1
    click(p,'.in-search button')
    expect(p.locator(f'[data-block="{dest}"]')).to_have_class(__import__('re').compile('highlighted'))
    click(p,'.read-actions button',0)
    p.wait_for_selector('.primer-lexicon')
    assert p.locator('.primer-lexicon details').count()>0
    p.locator('.primer-lexicon input').fill('Comprador')
    expect(p.locator('.primer-lexicon details').first).to_contain_text('买办')
    p.locator('.primer-lexicon input').fill('农民协会')
    click(p,'.primer-lexicon details .text-btn')
    p.wait_for_selector('.text-row.highlighted')
    bed(p)
    saved=val(p)['spots']['v1-02']['line']
    log('Glossary jump:',saved, p.locator('.text-row.highlighted').first.get_attribute('data-block'))
    nav(p,'journal','.journal')
    nav(p,'read/v1-02','.reader')
    bed(p)
    assert val(p)['spots']['v1-02']['line']==saved,(val(p)['spots']['v1-02'],saved)
    log('Pass: paired text, Japanese switch at same paragraph, themes, notes, search, glossary and resume')
    nav(p,'read/v1-02/1','.reader [data-block="1"]')
    click(p,'[data-block="1"] .call-note')
    expect(p.locator('dialog .prose')).to_contain_text('〔1〕')
    p.keyboard.press('Escape')
    for aid,block,number,occ,text in [('v1-15',9,13,0,'〔10〕'),('v1-15',6,5,0,'缺少'),('v2-04',4,11,0,'东北四省'),('v2-23',17,9,0,'铜马'),('v2-23',17,9,1,'张角'),('v2-23',17,11,0,'王仙芝'),('v2-23',90,35,0,'缺少'),('v3-18',22,21,0,'郭沫若'),('v3-18',53,2,0,'罗章龙'),('v3-18',108,49,0,'学习和时局')]:
        nav(p,'read/'+aid+'/'+str(block),f'[data-block="{block}"]')
        click(p,f'[data-block="{block}"] .call-note[aria-label="注释 {number}"]',occ)
        expect(p.locator('dialog .prose')).to_contain_text(text)
        p.keyboard.press('Escape')
    log('Pass: normal notes, variant numbers, ambiguity, and separately numbered appendix')
def features(p):
    nav(p,'crossing','.cross-tabs')
    for i in [0,1,2,3,4]:
        click(p,'.cross-tabs button',i)
        if i==2:
            expect(p.locator('.specimen-pair b')).to_have_text(['怪物','怪物'])
            click(p,'.sample-tabs button',1)
            expect(p.locator('.specimen-pair b')).to_have_text(['紳士','有产者'])
        expect(p.locator('.cross-tabs button').nth(i)).to_have_attribute('aria-pressed','true')
        assert p.locator('.cross-spread .quote-link').count()>=1
    click(p,'.cross-spread .quote-link')
    p.wait_for_selector('[data-block="24"].highlighted')
    p.go_back()
    p.wait_for_selector('.cross-tabs')
    expect(p.locator('.cross-tabs button').last).to_have_attribute('aria-pressed','true')
    nav(p,'dispatch','.archive-page')
    expect(p.locator('.archive-quotes blockquote')).to_have_count(2)
    click(p,'.blind-picks button',1)
    click(p,'.dossier-body>.primary')
    p.wait_for_selector('.archive-memo')
    p.locator('.archive-memo textarea').fill('为什么只有六天？')
    click(p,'.archive-memo .primary')
    assert val(p)['marks']['v3-19:2']['note']=='为什么只有六天？'
    click(p,'.archive-next')
    p.wait_for_selector('.archive-page .source-list')
    for i in range(3):
        click(p,'.blind-picks button',i)
        expect(p.locator('.archive-reply')).to_be_visible()
    log('Pass: international features, primary source anchors and marginal notes')
def library(p):
    nav(p,'library','.library')
    expect(p.locator('.entry')).to_have_count(159)
    for v,count in enumerate([159,18,40,31,70]):
        click(p,'.volume-list button',v)
        expect(p.locator('.entry')).to_have_count(count)
    click(p,'.volume-list button')
    click(p,'.filters button',1)
    expect(p.locator('.entry')).to_have_count(6)
    click(p,'.filters button')
    for word in ['Report on an Investigation','ベルトラム','农民协会','1938','captured Japanese soldiers']:
        p.locator('.lib-search input').first.fill(word)
        p.wait_for_timeout(400)
        assert p.locator('.entry').count()>0,word
    click(p,'.entry-title')
    p.wait_for_selector('.reader')
    assert '/v2-05/25' in p.url,p.url
    log('Pass: 4 volumes, trilingual search, year, text and exact passage result')
def maps(p,flat=False):
    nav(p,'atlas/east/tokyo','.atlas')
    p.wait_for_selector('.map-point')
    if flat:expect(p.locator('.map-control')).to_contain_text('2D')
    seen=0
    for i in range(3):
        click(p,'.atlas-tabs button',i)
        p.wait_for_selector('.map-point')
        p.wait_for_timeout(180)
        for j in range(p.locator('.map-labels button').count()):
            node=p.locator('.map-labels button').nth(j)
            name=node.inner_text()
            node.click()
            expect(p.locator('.map-entry h2')).to_have_text(name)
            assert p.locator('.map-read').inner_text()
            seen+=1
        click(p,'.map-zoom button')
        expect(p.locator('.map-control')).to_contain_text('1.3×')
        click(p,'.map-zoom button',2)
        expect(p.locator('.map-control')).to_contain_text('1.0×')
        if not flat:
            p.locator('.map-control input').press('End')
            expect(p.locator('.map-control')).to_contain_text('62°')
        b=p.locator('canvas').bounding_box()
        assert b['width']>200 and b['height']>150
        x,y=b['x']+b['width']*.33,b['y']+b['height']*.62
        p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+16,y-22);p.mouse.up()
    assert seen==18,seen
    click(p,'.map-read')
    p.wait_for_selector('.reader')
    log('Pass: 3 maps, 18 sites and article links, '+('2D fallback' if flat else 'WebGL tilt, pan and zoom'))
def notebook(p,browser):
    nav(p,'journal','.journal')
    with TemporaryDirectory() as tmp:
        for selector,file in [('.journal .page-top .primary','export.md'),('.journal .page-top .secondary','backup.json')]:
            with p.expect_download() as d:click(p,selector)
            d.value.save_as(Path(tmp,file))
        md=Path(tmp,'export.md').read_text('utf-8')
        assert 'Test chongqing' in md and '核对原文と English 原注' in md and '105' in md
        raw=json.loads(Path(tmp,'backup.json').read_text('utf-8'))
        assert len(raw['stories'])==6
        p2=newpage(browser,'ja-JP',390,844)
        expect(p2.locator('html')).to_have_attribute('lang','ja-JP')
        click(p2,'.phone-language')
        click(p2,'dialog .languages button',1)
        expect(p2.locator('html')).to_have_attribute('lang','en')
        nav(p2,'journal','.journal')
        p2.locator('input[type=file]').set_input_files(Path(tmp,'backup.json'))
        expect(p2.locator('.toast')).to_contain_text('merged')
        assert raw['marks']==val(p2)['marks'] and raw['stories']==val(p2)['stories']
        p2.locator('input[type=file]').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':b'{}'})
        expect(p2.locator('.toast')).to_contain_text('failed')
        assert val(p2)['marks']==raw['marks']
        p2.evaluate("""k=>{
            const data=JSON.parse(localStorage.getItem(k))
            data.stories=null
            data.spots['damaged']={}
            data.marks['damaged']={when:1,note:'bad'}
            data.size=400
            localStorage.setItem(k,JSON.stringify(data))
        }""",key)
        p2.reload()
        p2.wait_for_selector('.journal')
        assert val(p2)['marks']==raw['marks'] and val(p2)['spots']==raw['spots']
        assert val(p2)['size']==20 and val(p2)['stories']=={}
        p2.context.close()
    log('Pass: Markdown export, JSON round-trip across languages, mobile menu, invalid import protection')
if __name__=='__main__':
    errors=[];network=[]
    cases=sys.argv[1:] or ['scene','reader','features','library','maps','notebook','flat']
    with sync_playwright() as agent:
        b=get_browser(agent)
        try:
            page=newpage(b)
            for case in cases:
                log('Checking',case)
                if case=='flat':
                    page.context.close()
                    page=newpage(b,'en-US',390,844,True)
                    maps(page,True)
                elif case=='notebook':notebook(page,b)
                else:globals()[case](page)
                assert not errors,errors[:6]
            assert not network,network
            log('All requested checks passed. No remote HTTP requests and no console errors.')
        except Exception:
            log('Failed in',page.url[-100:],'errors',errors[:4])
            page.screenshot(path=out/'failure.png')
            raise
        finally:b.close()
