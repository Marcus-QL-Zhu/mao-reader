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
def snap(p,k):
    p.evaluate("Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{})))")
    p.screenshot(path=out/f'flow_{k}.png')
def scene(p):
    nav(p,'home','.front-page')
    assert p.locator('.front-scenes article').count()==6
    for name,(aid,size) in articles.items():
        nav(p,'scene/'+name+'/0','.story-'+name)
        for i in range(size):
            expect(p.locator('.scene-steps .now')).to_have_text('%02d'%(i+1))
            if i==0:
                click(p,'.leaf-guide button')
                p.wait_for_selector('.primer-lexicon')
                p.keyboard.press('Escape')
                click(p,'.scene-toolbar>.quiet',1)
                p.wait_for_selector('.chart-sheet .cartography')
                p.keyboard.press('Escape')
            if p.locator('.questions button').count():click(p,'.questions button',0)
            if name=='hunan' and i==1:
                click(p,'.rice-price button',2)
                expect(p.locator('.rice-price button').last).to_have_attribute('aria-pressed','true')
            if name=='war' and i<2:
                click(p,'[data-unfold]')
                p.locator('[data-line]').fill('战况 test '+str(i))
                expect(p.locator('.proof-sheet').last).to_contain_text('test '+str(i))
                if i==1:click(p,'.predict button',0)
                else:snap(p,'article-wire')
            if name=='war' and i==2:
                assert p.locator('[data-later]').count()==0
                for j in [1,2]:click(p,f'[data-phase="{j}"]')
                click(p,'[data-later]')
                expect(p.locator('.later-case')).to_contain_text('1945')
            if name=='yanan' and i==1:
                p.locator('[data-line=first]').fill('生产关系')
            if name=='yanan' and i==2:
                expect(p.locator('.recheck')).to_contain_text('生产关系')
                p.locator('[data-line=second]').fill('这是谁的种子？')
            if name=='chongqing' and i==0:p.locator('[data-line=letter]').fill('等你回来')
            if name=='chongqing' and i==1:
                for j,x in enumerate([1,0,0]):click(p,f'[data-clause="{j}-{x}"]')
                assert p.locator('.amended').count()==3
                assert p.locator('.clip-fact>strong').count()==3
                snap(p,'pact')
            if name=='chongqing' and i==2:
                expect(p.locator('.recheck')).to_contain_text('等你回来')
                p.locator('[data-line=news]').fill('军队问题还在谈')
            if name=='practice' and i==2:
                p.locator('[data-line=revise]').fill('夜校也要钱')
                p.locator('[data-line=test]').fill('试排课')
            if name=='bertram' and i==2:p.locator('[data-line=question]').fill('回家的士兵')
            click(p,'.scene-next .primary')
        expect(p.locator('.scene-page')).to_have_class(__import__('re').compile('recap'))
        if name=='practice':
            assert p.locator('.thinking-step').count()==3
            expect(p.locator('.thinking-step').nth(1)).to_contain_text('夜校也要钱')
            snap(p,'practice')
        if name=='hunan':expect(p.locator('.into-book q').first).to_contain_text('粮食不够吃')
        p.locator('.scene-memo textarea').fill('Test '+name+' 读書')
        click(p,'.scene-next .primary')
        p.wait_for_selector('.reader')
        assert '/'+aid+'/' in p.url
        assert val(p)['stories'][name]['memo']=='Test '+name+' 读書'
        click(p,'.go-back-strip')
        p.wait_for_selector('.recap')
    log('Pass: 20 scenes in 6 works, sources, terms, wires, stages, clause corrections, comparison, return')
def thread(p):
    nav(p,'home','.front-page')
    for i in [0,1]:
        click(p,f'[data-child="{i}"]')
        expect(p.locator('.child-sheet')).to_contain_text('唐生智' if not i else '叶开鑫')
        click(p,'.child-sheet .primary')
        p.wait_for_selector('.chart-comparison')
        p.keyboard.press('Escape')
        p.keyboard.press('Escape')
    for k in ['mill','lease','roll','pond','loan','raid','base','council','land','verdict']:
        nav(p,'thread/'+k,'.chapter-'+k)
        if k=='land':
            focus=p.locator('.divide-grain input')
            focus.press('Home')
        picks={'roll':[2],'raid':[1,0,2],'council':[3,2],'land':[2,0,1]}.get(k,[0])
        for i in picks:
            click(p,f'[data-offer="{i}"]')
            p.wait_for_selector('.response')
        if k=='lease':
            click(p,'[data-bargain]')
            click(p,'[data-purse=share]')
            click(p,'[data-ask]')
            click(p,'[data-knock]')
            p.wait_for_selector('[data-outcome=old]')
            snap(p,'agreement')
        if k=='verdict':p.locator('textarea').fill('能不能执行？')
        click(p,'.commit-turn')
        p.wait_for_selector('.history-leaf')
        if k=='mill':expect(p.locator('.reveal-copy')).to_contain_text('巡捕')
        if k=='lease':
            p.locator('.travel-note textarea').fill('租帖上的口信')
            click(p,'.history-leaf .text-btn')
            p.wait_for_selector('.split-slider')
            p.keyboard.press('Escape')
        if k=='raid':
            expect(p.locator('.memory-slip')).to_contain_text('没有署名')
            expect(p.locator('.raid-dates p').first).to_contain_text('四月')
        if k=='land':
            assert p.locator('.divide-grain input').input_value()=='40'
            expect(p.locator('.divide-grain .picked')).to_contain_text('25')
        if k=='pond':
            expect(p.locator('.history-leaf q')).to_contain_text('斗谷一工')
            click(p,'.history-leaf .extract-btn')
            p.wait_for_selector('.extract-scroll mark')
            p.wait_for_timeout(140)
            y=p.locator('.extract-scroll mark').first.evaluate("el=>el.getBoundingClientRect().top-el.closest('.extract-scroll').getBoundingClientRect().top")
            assert -8<y<p.locator('.extract-scroll').bounding_box()['height']-30,y
            assert p.locator('.extract-scroll').evaluate('e=>e.scrollHeight===e.clientHeight||e.scrollTop>0')
            snap(p,'quote')
            click(p,'.extract-top button')
            click(p,'.extract-foot .primary')
            p.wait_for_selector('.reader [data-block="94"].highlighted')
            click(p,'.go-back-strip')
            p.wait_for_selector('.chapter-pond .history-leaf')
        if k=='verdict':expect(p.locator('.notes-road')).to_contain_text('租帖上的口信')
        p.evaluate('window.scrollTo(0,0)')
        if k in ['roll','raid','council','land','verdict']:snap(p,k)
    assert len(val(p)['trail']['resolved'])==10
    log('Pass: two children, ten cases, back from passage, testimony over time, preserved calculations')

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
        assert p.locator('.cross-spread .extract-btn').count()>=1
    click(p,'.cross-spread .extract-btn')
    click(p,'.extract-foot .primary')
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
    expect(p.locator('.entry')).to_have_count(17)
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
    nav(p,'atlas/jun26/tang','.atlas-page')
    ids=p.locator('[data-period]').evaluate_all("els=>els.map(e=>e.dataset.period)")
    assert len(ids)==16
    total=0
    for epoch in ids:
        click(p,f'[data-period="{epoch}"]')
        p.wait_for_selector(f'.print-map[data-epoch="{epoch}"]')
        keys=p.locator('[data-faction]').evaluate_all("els=>els.map(el=>el.dataset.faction)")
        for k in keys:
            btn=p.locator(f'[data-faction="{k}"]')
            btn.click()
            expect(btn).to_have_attribute('aria-pressed','true')
            expect(p.locator('.chart-note-row b')).to_have_text(btn.inner_text())
            assert p.locator('.chart-stake').inner_text()
            total+=1
        if epoch in ('jun26','apr38'):
            click(p,'.chart-switch .secondary')
            slider=p.locator('.split-slider')
            for key,value in [('Home','0'),('End','100')]:
                slider.press(key)
                assert slider.input_value()==value
            click(p,'.chart-switch .secondary')
        if epoch in ('jun26','jan27','apr38','may38','mill','nov31','village'):
            p.evaluate('scrollTo(0,0)')
            snap(p,epoch+('flat' if flat else ''))
    assert total==98,total
    log('Pass: 16 dates, 98 profiles, both comparisons, mobile without WebGL' if flat else 'Pass: atlas, political groups and year comparisons')
def notebook(p,browser):
    nav(p,'journal','.journal')
    with TemporaryDirectory() as tmp:
        for selector,file in [('.journal .page-top .primary','export.md'),('.journal .page-top .secondary','backup.json')]:
            with p.expect_download() as d:click(p,selector)
            d.value.save_as(Path(tmp,file))
        md=Path(tmp,'export.md').read_text('utf-8')
        assert 'Test chongqing' in md and '核对原文と English 原注' in md and '租帖上的口信' in md and '纪要核对' in md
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
        assert raw['marks']==val(p2)['marks'] and raw['stories']==val(p2)['stories'] and raw['trail']==val(p2)['trail']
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
    cases=sys.argv[1:] or ['thread','scene','reader','features','library','maps','notebook','flat']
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
