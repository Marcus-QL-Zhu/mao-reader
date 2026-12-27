"""Checks for the woodcut edition. Uses local files and an isolated Edge profile."""
from folio import load,seek,measure,get_browser,sync_playwright,Path,out,uri
import json,sys,io,re,contextlib,time,zipfile,threading
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import unquote,urlsplit
from mimetypes import guess_type
cache=Path('.cache/woodcut')
cache.mkdir(exist_ok=True,parents=True)
def log(name,result):
    (cache/(name+'.json')).write_text(json.dumps(result,ensure_ascii=False,indent=1),encoding='utf-8')
def shot(page,name):
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(180)
    page.screenshot(path=out/(name+'.png'))
def ok(issues):
    assert not issues, str(issues[:3])
def no_errors(errs,p):
    assert not errs and p.locator('#folio').count(), (p.url[-60:],errs[:4])

def all_text(browser,lang,pocket=None):
    pair=None
    if pocket:
        pair=None if pocket=='single' else pocket
        c=browser.new_context(offline=True,is_mobile=True,has_touch=True,device_scale_factor=2,
            viewport={'width':320,'height':568},reduced_motion='reduce')
        p=c.new_page()
        errs=[]
        p.on('pageerror',lambda err:errs.append(str(err)))
        p.on('request',lambda req:errs.append(req.url[:144]) if req.url.startswith(('http:','https:')) else None)
        if pair:
            config=json.dumps(dict(size=32,dual=True,decisions={'pair':int(pair=='ja')}))
            p.add_init_script("localStorage.setItem('ink-woodcut.v3',"+json.dumps(config)+")")
        p.goto(uri+'?lang='+lang+'#read/v1-01/0')
        p.wait_for_selector('#reader .front')
        p.evaluate('document.fonts.ready')
    else:
        c,p,errs=load(browser,1180,840,lang,'read/v1-01/0',still=True)
    result=p.evaluate(r"""async ([lang,pair,pocket])=>{
      let data=window.__BOOK__.texts,list=data['texts/index.json'],total=0,notes=0,
          defects=[],format=[],missingRefs=[],names=[],badDates=[],overflowCount=0,parallel=0
      const next=()=>new Promise(requestAnimationFrame)
      const strip=s=>s.replace(/\s/g,'')
      const size=getComputedStyle(document.querySelector('.bound')).fontSize
      if(pocket&&(innerWidth!==320||!navigator.maxTouchPoints||size!==(pair?'32px':'20px')))throw Error('viewport or type size '+innerWidth+' '+size)
      for(const a of list){
        const want=a.titles[['zh','en','ja'].indexOf(lang)]
        if(!location.hash.startsWith('#read/'+a.id+'/'))location.hash='read/'+a.id+'/0'
        let attempt=0
        while((document.querySelector('#reader')?.dataset.article!==a.id||document.querySelector('.front h1')?.textContent!==want)&&attempt++<200)await next()
        if(attempt>=200)throw Error('Not mounted at '+a.id)
        const text=data['texts/'+lang+a.vol+'.json'][a.id]
        const blocks=[...document.querySelectorAll('.text-block .lang-block:not(.parallel)')]
        if(blocks.length!==text.length)throw Error('Block count '+a.id+' '+blocks.length+' vs '+text.length)
        const panel=document.querySelector('.front-meta').textContent
        if(panel.includes('undefined')||panel.includes('NaN'))badDates.push([a.id,a.date,panel])
        const x=document.querySelector('#pages')
        if(x.scrollWidth>x.clientWidth+3){overflowCount++;names.push([a.id,x.clientWidth,x.scrollWidth])}
        if(pocket){
          const paired=document.querySelectorAll('.text-block .lang-block.parallel')
          if(paired.length!==(pair?text.length:0))throw Error('Parallel count '+a.id)
          paired.forEach((b,i)=>{
            const original=data['texts/'+pair+a.vol+'.json'][a.id][i]
            const expected=pair==='zh'?original[1]:original
            if(!b.lang.startsWith(pair)||strip(b.textContent)!==strip(expected))defects.push([a.id,i,pair])
            parallel++
          })
          for(const b of document.querySelectorAll('.text-block .lang-block, .front h1, .edition-detail, .compare-extract>button')){
            const r=b.getBoundingClientRect()
            if(r.left < -2 || r.right > innerWidth+2 || b.scrollWidth>b.clientWidth+3 || b.scrollHeight>b.clientHeight+4){
              overflowCount++
              if(names.length<10)names.push([a.id,b.closest('[data-block]')?.dataset.block,b.className,b.clientWidth,b.scrollWidth,b.clientHeight,b.scrollHeight])
            }
          }
        }
        blocks.forEach((b,i)=>{
          let expected=lang==='zh'?text[i][1]:text[i],got=b.textContent
          ++total
          if(!expected||got!==expected){
            if(expected&&strip(got)===strip(expected))format.push([a.id,i])
            else defects.push([a.id,i,got.slice(0,80),expected?.slice(0,80)])
          }
        })
        notes+=document.querySelectorAll('.foot-ref').length
        if(!document.querySelector(".orientation p")?.textContent?.trim()||!document.querySelector(".fold-handle b")?.textContent?.trim()||!document.querySelector('.front-scene img')?.getAttribute('src'))missingRefs.push(a.id)
      }
      return {lang,pair,size,works:list.length,total,parallel,notes,defects,whitespace:format.length,format:format.slice(0,6),badDates,missingRefs,overflowCount,names}
    }""",[lang,pair,bool(pocket)])
    no_errors(errs,p)
    log('fulltext-'+lang+('-320-'+pocket if pocket else ''),result)
    print('TEXT',str(result)[:570],flush=True)
    c.close()
    assert result['total']==5041 and result['works']==159
    assert result['notes']==1225*(2 if pair else 1),result['notes']
    for k in ['defects','missingRefs','names','badDates']:ok(result[k])
    return result

def phone_text(args):
    from hashlib import sha256
    digest=lambda:sha256(Path('落笔之前·木刻版.html').read_bytes()).hexdigest()
    pairs=['zh-single','en-single','ja-single','zh-en','zh-ja','en-zh','ja-zh']
    assert all(s in pairs for s in args)
    report={'html':digest(),'width':320,'height':568,'runs':[]}
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel='msedge',headless=True,chromium_sandbox=True,
            args=['--no-first-run','--disable-background-networking'])
        report['edge']=b.version
        try:
            for target in args or pairs:
                report['runs'].append(all_text(b,*target.split('-')))
        finally:b.close()
    assert report['html']==digest()
    if not args:log('phone-text',report)

def wide_matrix(browser,lang,w,h,buttons=False):
    c,p,errs=load(browser,w,h,lang,'walk/chair/0',still=True)
    result=p.evaluate(r"""async check=>{
      const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)]
      const wait=()=>new Promise(requestAnimationFrame)
      const settle=async()=>{await wait();await wait()}
      const until=async test=>{let i=0;while(!test()&&i++<160)await wait();if(i>=160)throw Error('Stalled '+location.hash)}
      let alerts=[],buttons=0,stops=0,details=[],failures=[]
      const checkUI=(info)=>{
       if(!q('#film'))throw Error('Root gone '+info)
       for(const node of qa('body,#mast,#folio,#workspace,#main,#desk,.desk-body,#film,.frame,.transport,.stops,.panorama,.panorama>div:not(.scroll-print,.gate),.script,.script-roll,.frame-print,.map-slot,.fixed-tools,.mapdate,.mapmodes,.reeltools,.forward,.choices,.choices button,.proof-controls,.show-controls,.subline,.contact-sheet,.chalkboard,.mouths,.rubber,.address-line,.wall-key,.type-bed,.glass,.roll-more,.chart-layers,.glass-wall,.date-over,.wire,.ink-desk,.line-read,.hot,.made,.pano-head,.area-bands,.fund-claim,.family-food,.power-choice,.frame .action,.title,.script-roll textarea,.minbao,.relay,.year-mark i,.gate-control,.account-sheet,.forward span,.formula,.spindles,.date-buttons,.scrub,.stop')){
         const box=node.getBoundingClientRect()
         const c=getComputedStyle(node)
         if(!node.clientWidth||!node.clientHeight||c.visibility==='hidden')continue
         const outside=node.scrollWidth>node.clientWidth+4||node.scrollHeight>node.clientHeight+6&&!['auto','scroll'].includes(c.overflowY)
         if(outside)alerts.push([info,node.id||node.className,[node.clientWidth,node.scrollWidth,node.clientHeight,node.scrollHeight]])
       }
       const scene=q('.panorama')?.getBoundingClientRect()
       if(scene)for(const b of qa('.panorama .arrange,.panorama .glass,.panorama .hand-print,.panorama .show-controls,.panorama .roll-drag,.panorama .gate-control,.panorama .chalkboard,.panorama .telegraph,.panorama .forecast,.panorama .handover,.panorama .fund-sheet,.panorama .shadow-stage .scrim,.panorama .date-over,.panorama .voice-tags')){
         const r=b.getBoundingClientRect()
         if(r.width&&r.height&&(r.top<scene.top-4||r.bottom>scene.bottom+4||r.left<scene.left-6||r.right>scene.right+6))failures.push([info,b.className,Math.round(r.top-scene.top),Math.round(r.bottom-scene.bottom)])
       }
      }
      q('[data-tool=route]').click();await until(()=>q('.route-row'))
      const itinerary=qa('[data-to]').map(n=>n.dataset.to)
      q('#desk .close').click();await settle()
      for(const id of itinerary){
       location.hash='walk/'+id+'/0'
       await until(()=>q('#film')?.dataset.scene===id)
       let count=qa('.stop').length
       for(let i=0;i<count;i++){
        const part=id+'/'+i
        if(i)qa('.stop')[i].click()
        await until(()=>qa('.stop')[i]?.getAttribute('aria-current')==='step')
        await settle()
        checkUI(part)
        stops++
        if(id!=='chair'){
          const f=q('.frame')
          if(!f.dataset.workId||!f.dataset.passage)throw Error('No source at '+part)
          details.push([part,f.dataset.workId,+f.dataset.passage,q('.script-roll')?.scrollHeight,q('.script-roll')?.clientHeight])
        }
        if(check)for(let group of qa('[data-pick]')){
          const field=group.dataset.pick
          const limit=group.querySelectorAll('button').length
          for(let j=0;j<limit;j++){
           const sel='[data-pick="'+field+'"] button'
           if(!qa(sel)[j])break
           qa(sel)[j].click()
           await settle()
           if(!q('#film')||qa(sel)[j]?.getAttribute('aria-pressed')!=='true')throw Error(part+' failed choice '+field+' '+j)
           checkUI(part+' / '+field+' '+j);buttons++
          }
        }
       }
      }
      return {itinerary,stops,buttons,alerts,failures,details}
    }""",buttons)
    no_errors(errs,p)
    log('matrix-'+lang+'-'+str(w),result)
    print('MATRIX',lang,w,'scenes',len(result['itinerary']),'steps',result['stops'],'choices',result['buttons'],'overflow',len(result['alerts']),result['alerts'][:4],'offstage',len(result['failures']),result['failures'][:4],flush=True)
    c.close()
    assert result['stops']==66 and len(result['itinerary'])==21
    if buttons:assert result['buttons']>=75
    return result


def trigger(p,selector,i=0):
    p.locator(selector).nth(i).click()
    p.wait_for_timeout(115)
def fill_field(p,selector,value):
    p.fill(selector,value)
    # The mobile keyboard temporarily replaces the scene bar and drawer close button.
    if p.evaluate("matchMedia('(max-width:830px), (max-height:560px) and (orientation:landscape)').matches"):
        trigger(p,'.input-done')
        p.wait_for_selector('#folio:not([data-writing])')
    assert p.input_value(selector)==value
def close_desk(p):
    trigger(p,'#desk .close')
    p.wait_for_selector('#desk',state='detached')
def open_desk(p,tool):
    trigger(p,f'[data-tool="{tool}"]')
    p.wait_for_selector('#desk')
    p.wait_for_timeout(160)
def check_page(p,no,cue=None):
    p.locator(f'#film[data-scene="{no}"]').wait_for()
    if cue is not None:
        p.wait_for_function("i=>document.querySelectorAll('.stop')[i]?.getAttribute('aria-current')==='step'",arg=cue)
def check_read(p,name,line):
    p.wait_for_selector('#reader[data-article="'+name+'"]')
    p.wait_for_function("v=>document.querySelector('.book-foot input')?.value===v",arg=str(line))
    p.wait_for_timeout(185)
def drag(p,selector,coords):
    box=p.locator(selector).bounding_box()
    a,b,c,d=coords
    p.mouse.move(box['x']+a*box['width'],box['y']+b*box['height'])
    p.mouse.down()
    p.mouse.move(box['x']+c*box['width'],box['y']+d*box['height'],steps=8)
    p.mouse.up()
def memory(p):
    p.wait_for_timeout(335)
    return p.evaluate("JSON.parse(localStorage.getItem('ink-woodcut.v3'))")
def export_file(p,selector,idx=0):
    with p.expect_download() as dl:
        p.locator(selector).nth(idx).click()
    item=dl.value
    return item.suggested_filename,item.path().read_bytes()

def reading(browser,lang='zh',width=1440,height=900):
    c,p,errs=load(browser,width,height,lang,'read/v1-02/75',still=True)
    check_read(p,'v1-02',75)
    def marker():
        return p.evaluate("""()=>{let x=document.querySelector('#pages'),b=document.querySelector('[data-block="75"]'),r=b.getBoundingClientRect();return [x.scrollTop,Math.round(r.top-x.getBoundingClientRect().top),r.height,x.scrollWidth-x.clientWidth]}""")
    scroll0=marker()
    assert abs(scroll0[1]-26)<4,scroll0
    p.locator('#pages').evaluate('(x,a)=>x.scrollBy(0,a)',min(50,int(scroll0[2]*.29)))
    p.wait_for_timeout(300)
    scroll1=marker()
    assert scroll1[0] > scroll0[0] + 8
    open_desk(p,'map')
    assert p.input_value('.mapdate select')=='village'
    assert p.input_value('.power-choice select')=='court'
    if lang=='zh':assert '轿工' in p.inner_text('.power-detail h3')
    assert p.input_value('.book-foot input')=='75'
    shot(p,lang+'-'+str(width)+'-map-bearers')
    trigger(p,'.local-switch button',1)
    assert p.input_value('.mapdate select')=='jun26'
    trigger(p,'.mapmodes button',1)
    p.locator('.seam').wait_for()
    drag(p,'.wipe-layer input',(.46,.5,.74,.5))
    assert int(p.input_value('.wipe-layer input'))>=65
    shot(p,lang+'-'+str(width)+'-map-wipe')
    p.keyboard.press('Escape')
    p.wait_for_timeout(360)
    scroll2=marker()
    assert p.input_value('.book-foot input')=='75'
    assert abs(scroll1[0]-scroll2[0])<4,(scroll1,scroll2)
    trigger(p,'.book-head>div>button')
    trigger(p,'[data-pen]')
    fill_field(p,'#desk textarea','在湘乡，打轿子也断了谁的生计？ Test & 確認')
    close_desk(p)
    assert '湘乡' in p.inner_text('[data-block="75"] .memo')
    trigger(p,'[data-settings]')
    trigger(p,'.settings input',1)
    trigger(p,'.settings .line button',1)
    trigger(p,'.settings .line button',4)
    close_desk(p)
    p.wait_for_timeout(260)
    assert p.get_attribute('#reader','data-stock')=='night'
    assert p.locator('.lang-block.parallel').count()>80
    assert marker()[3]<=3
    shot(p,lang+'-'+str(width)+'-parallel')
    if p.is_visible('[data-idiom="en"]'):trigger(p,'[data-idiom="en"]')
    else:p.select_option('.mobile-lang select','en')
    p.wait_for_timeout(310)
    assert 'en' in p.get_attribute('#folio','lang')
    assert p.input_value('.book-foot input')=='75',marker()
    assert p.is_visible('[data-source]')
    trigger(p,'[data-source]')
    assert p.locator('#desk a').count()
    close_desk(p)
    seek(p,'read/v4-06/0')
    trigger(p,'[data-block="0"] [data-walk="talks"]')
    check_page(p,'talks',1)
    trigger(p,'.rubber button',1)
    assert p.get_attribute('.frame','data-passage')=='10'
    assert p.get_attribute('[data-tool="read"]','data-resume')=='0'
    trigger(p,'[data-tool="read"]')
    check_read(p,'v4-06',0)
    trigger(p,'[data-tool="back"]')
    check_page(p,'talks',1)
    trigger(p,'.read-this')
    check_read(p,'v4-06',10)
    p.go_back()
    check_page(p,'talks',1)
    p.go_forward()
    check_read(p,'v4-06',10)
    open_desk(p,'library')
    fill_field(p,'.fields input','On Practice')
    p.wait_for_timeout(400)
    assert p.locator('.work-list [data-work]').count()>0
    trigger(p,'.work-list [data-work="v1-17"]')
    check_read(p,'v1-17',0)
    seek(p,'read/v4-70/0')
    trigger(p,'.colophon>div button',1)
    check_page(p,'paper',2)
    no_errors(errs,p)
    print('READ',lang,width,'stable scrolling',scroll1,scroll2,'map, notebook, parallel, sources, jump, search, end OK',flush=True)
    c.close()

def journal(p,lang):
    seek(p,'walk/paper/2')
    trigger(p,'.contact-sheet button',0)
    trigger(p,'.contact-sheet button',5)
    trigger(p,'[data-pick=view0] button',1)
    trigger(p,'[data-pick=view5] button',2)
    text='<em>手记</em> 甲乙 & 日本語 '+lang+' </script> 1234'
    fill_field(p,'.write textarea',text)
    n,html=export_file(p,'[data-export]')
    assert n=='before-the-ink-'+lang+'.html',n
    assert html.count(b'data:image/webp;base64,')==3
    assert b'<script' not in html and '&lt;em&gt;手记&lt;/em&gt;'.encode() in html
    assert ('有疑问' if lang=='zh' else '疑問' if lang=='ja' else 'Challenges').encode() in html
    extra=p.context.new_page()
    extra.set_content(html.decode('utf-8'),wait_until='load')
    assert extra.locator('img').count()==3
    assert extra.evaluate("[...document.images].every(i=>i.naturalWidth>200)")
    assert text in extra.inner_text('body')
    assert extra.locator('script,iframe,em').count()==0
    extra.emulate_media(media='print')
    pdf=extra.pdf(format='A4')
    assert pdf.startswith(b'%PDF-') and len(pdf)>10000
    extra.close()
    p.reload()
    check_page(p,'paper',2)
    assert p.input_value('.write textarea')==text
    open_desk(p,'journal')
    g,md=export_file(p,'.tools-row button')
    assert g.endswith('.md') and text.encode() in md
    n,raw=export_file(p,'.tools-row button',1)
    data=json.loads(raw)
    assert data['drafts']['essay']==text and data['decisions']['view0']==1
    data['drafts'].update(essay='Should not replace',school='Archive draft')
    data['marks']['v1-01:0']={'line':0,'id':'v1-01','favorite':True,'when':10000,'note':'Backup note'}
    data['marks']['v1-01:9000']={'line':9000,'id':'v1-01','favorite':True,'when':10000,'note':'Bad reference'}
    p.set_input_files('input[type="file"]',{'name':n,'mimeType':'application/json','buffer':json.dumps(data).encode()})
    trigger(p,'.import .red')
    m=memory(p)
    assert m['drafts']['essay']==text and m['drafts']['school']=='Archive draft'
    assert m['marks']['v1-01:0']['note']=='Backup note' and 'v1-01:9000' not in m['marks']
    close_desk(p)
    print('JOURNAL',lang,'HTML',len(html),'PDF',len(pdf),'reloaded, merged OK',flush=True)

def legacy_journal(browser,lang,edition=uri):
    """Load a previous-edition notebook in an isolated phone browser."""
    c=browser.new_context(offline=True, is_mobile=True, has_touch=True,
        viewport={'width':320,'height':568}, reduced_motion='reduce', accept_downloads=True)
    p=c.new_page()
    errors=[]
    p.set_default_timeout(9000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('requestfailed',lambda r:errors.append(r.url[:120]))
    # The largest permitted value for every study field in the cover edition.
    old=json.loads(Path(__file__).with_name('woodcut_60980b5.json').read_text('utf8'))
    assert len(old)==311
    draft='先核实来电 / Compare accounts / もう一度調べる'
    backup=dict(version=3,marks={},spots={},decisions=old,drafts={'edit-v2-30':draft})
    def go(work):
        p.goto(edition+'?lang='+lang+'&study='+work+'#read/'+work+'/0')
        p.wait_for_selector(f'#reader[data-article="{work}"] details[open] .occasion')
        assert p.locator('#folio').get_attribute('lang').startswith(lang)
    def expect(group,index):
        assert p.locator(f'.period [data-dial="{group}"][data-to="{index}"]').get_attribute('aria-pressed')=='true'
    try:
        go('v4-12')
        open_desk(p,'journal')
        p.set_input_files('input[type=file]',dict(name='notebook.json',mimeType='application/json',
                                                   buffer=json.dumps(backup).encode()))
        p.locator('.import .red').tap()
        p.wait_for_selector('.import .red',state='detached')
        assert draft in p.inner_text('#desk')
        close_desk(p)
        restored=memory(p)['decisions']
        for name,value in old.items():
            assert restored.get(name)==value,name
        expect(2,0)
        p.locator('.cloth-book [data-to="1"]').tap()
        assert memory(p)['decisions']['study-v4-12-2']==1
        p.reload()
        p.wait_for_selector('.cloth-book')
        expect(2,1)
        for name in ['v4-09','v4-20']:
            go(name)
            assert p.locator('.print-spread').count()==1 and not p.locator('.period').count()
        go('v2-19')
        assert p.locator('.reading-file .dispatch-strip').count()==1
        go('v4-37')
        expect(0,1)
        expect(3,0)
        assert p.locator('[data-reveal="4"]').get_attribute('aria-expanded')=='false'
        go('v4-38')
        assert not p.locator('.levy-book [data-toggle]').count()
        go('v4-50')
        assert not p.locator('.treaty-desk .dispatch-strip').count()
        open_desk(p,'journal')
        _,raw=export_file(p,'.tools-row button',1)
        saved=json.loads(raw)
        assert saved['drafts']['edit-v2-30']==draft and saved['decisions']['study-v4-12-2']==1
        assert all(saved['decisions'].get(k)==v for k,v in old.items())
        no_errors(errors,p)
        print('LEGACY',lang,len(old),'choices, old draft, revised studies and re-export OK',flush=True)
    finally:
        c.close()

def journeys(browser):
    c,p,errs=load(browser,390,844,'en','walk/war/0',still=True)
    assert p.locator('[data-pick=headline],.wire-headline').count()==0
    trigger(p,'.stop',1)
    assert 'No April headline' in p.inner_text('.recalled')
    trigger(p,'.recalled')
    trigger(p,'.wire')
    assert p.locator('[data-pick=headline] button[aria-pressed=true]').count()==0
    trigger(p,'[data-pick=headline] button',1)
    assert p.inner_text('.wire-headline b')==p.inner_text('[data-pick=headline] button[aria-pressed=true]')=='China set for swift victory'
    assert 'one battle' in p.locator('p.answer').last.inner_text()
    trigger(p,'.spare-note summary')
    fill_field(p,'textarea','Reports differ')
    trigger(p,'.stop',1)
    assert 'Reports differ' in p.inner_text('.recalled')
    drag(p,'.wipe-layer input',(.72,.5,.27,.5))
    assert int(p.input_value('.wipe-layer input'))<36
    trigger(p,'.date-buttons button',2)
    assert int(p.input_value('.wipe-layer input'))==0
    seek(p,'walk/practice/0')
    trigger(p,'.spare-note summary')
    fill_field(p,'textarea','I need to ask first.')
    trigger(p,'.stop',2)
    assert not p.locator('.field-test').count()
    trigger(p,'[data-pick=schooltest] button',0)
    assert 'prediction about all schooling failed' in p.inner_text('.field-test')
    trigger(p,'[data-pick=schooltest] button',1)
    assert 'explanation fits' in p.inner_text('.field-test') and 'second village' in p.inner_text('.field-test')
    trigger(p,'.spare-note summary')
    assert 'I need to ask first.' in p.inner_text('.spare-note') and p.locator('del').count()==0
    seek(p,'walk/stage/1')
    assert 'Sample' in p.inner_text('.recalled')
    seek(p,'walk/talks/1')
    trigger(p,'.rubber button',1)
    assert 'Conditional' in p.inner_text('.rubber')
    trigger(p,'[data-pick=clause1] button',2)
    assert 'Edition note' in p.inner_text('.read-this')
    trigger(p,'.stop',2)
    assert 'twenty divisions' not in p.inner_text('.proof-note')
    seek(p,'walk/land/0')
    counts=[]
    for i in range(3):
        trigger(p,'.area-bands button',i)
        counts.append(p.locator('.tract polygon[fill="url(#furrow)"]').count())
    assert counts==[14,6,0],counts
    seek(p,'walk/paper/1')
    assert p.locator('.ration svg').count()==8
    answers=[]
    for n in [0,2,4]:
        p.locator('.amount input').first.focus()
        p.keyboard.press('Home')
        for i in range(n):p.keyboard.press('ArrowRight')
        answers.append(p.inner_text('p.answer'))
    assert len(set(answers))==3,answers
    assert memory(p)['decisions']['dues']==4
    journal(p,'en')
    no_errors(errs,p)
    print('JOURNEYS',counts,'drafts, no prefilled answers, comparison, grain, notes OK',flush=True)
    c.close()
def motion(browser):
    c,p,errs=load(browser,1440,900,'zh',reduced=False,still=False)
    assert not p.locator('#stage.still').count()
    assert p.locator('#cloth').is_visible()
    trigger(p,'.reeltools button')
    assert p.locator('.reeltools button').first.get_attribute('aria-pressed')=='true'
    shot(p,'zh-1440-open')
    drag(p,'#stage',(.14,.48,.55,.48))
    check_page(p,'chair',1)
    shot(p,'zh-1440-cloth')
    trigger(p,'.stop',2)
    check_page(p,'chair',2)
    p.wait_for_timeout(750)
    shot(p,'zh-1440-bearer')
    trigger(p,'.stop',3)
    check_page(p,'chair',3)
    p.wait_for_timeout(870)
    shot(p,'zh-1440-text')
    trigger(p,'#page button.red')
    check_read(p,'v1-02',75)
    trigger(p,'[data-tool=back]')
    check_page(p,'chair',3)
    trigger(p,'.forward')
    check_page(p,'salt',0)
    p.evaluate('document.activeElement.blur()')
    p.keyboard.press('ArrowRight')
    check_page(p,'salt',1)
    p.keyboard.press('ArrowLeft')
    check_page(p,'salt',0)
    seek(p,'walk/hall/0')
    assert p.is_visible('.gate canvas')
    drag(p,'.gate',(.49,.72,.49,.31))
    check_page(p,'hall',1)
    open_desk(p,'route')
    trigger(p,'[data-to=print]')
    check_page(p,'print',0)
    trigger(p,'.glass')
    assert p.is_visible('.proof-block canvas')
    drag(p,'.proof-block',(.5,.14,.5,.66))
    shot(p,'zh-1440-ink')
    trigger(p,'.proof-controls button')
    p.wait_for_selector('.proof-copy[aria-hidden="false"]',state='attached')
    shot(p,'zh-1440-imprint')
    assert memory(p)['decisions']['imprint']>=90
    seek(p,'walk/war/0')
    trigger(p,'.wire')
    p.wait_for_selector('.wire-headline')
    trigger(p,'[data-pick=headline] button',2)
    shot(p,'zh-1440-received')
    no_errors(errs,p)
    print('MOTION',p.url[-27:],'WebGL curtain, audio toggle, gate, press, telegram, keyboard OK',flush=True)
    c.close()
def flows(b):
    reading(b)
    reading(b,'ja',390,844)
    journeys(b)
    motion(b)

@contextlib.contextmanager
def hosted():
    archive=Path('落笔之前·木刻版-web.zip')
    with zipfile.ZipFile(archive) as z:
        assert not z.testzip()
        data={name:z.read(name) for name in z.namelist()}
    for name,blob in data.items():assert blob==Path('folio/web',name).read_bytes(),name
    class Local(BaseHTTPRequestHandler):
        def do_GET(self):
            name=unquote(urlsplit(self.path).path)
            if not name.startswith('/reader/'):return self.send_error(404)
            name=name[8:] or 'index.html'
            if name not in data:return self.send_error(404)
            mime={'.js':'application/javascript','.webp':'image/webp','.woff2':'font/woff2'}.get(Path(name).suffix) or guess_type(name)[0] or 'application/octet-stream'
            self.send_response(200)
            self.send_header('Content-Type',mime)
            self.send_header('Content-Length',str(len(data[name])))
            self.end_headers()
            self.wfile.write(data[name])
        def log_message(self,*args):pass
    server=ThreadingHTTPServer(('127.0.0.1',0),Local)
    thread=threading.Thread(target=server.serve_forever,daemon=True)
    thread.start()
    try:yield f'http://127.0.0.1:{server.server_port}/reader/'
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
def site(b):
    with hosted() as root:
        errs=[]
        def local(route):
            dest=route.request.url
            if dest.startswith(root):route.continue_()
            else:
                errs.append(dest[:120])
                route.abort()
        def fresh_reader():
            context=b.new_context(viewport={'width':1240,'height':800},locale='en-US',reduced_motion='reduce')
            p=context.new_page()
            p.set_default_timeout(10000)
            context.route('http**://**/*',local)
            p.on('pageerror',lambda e:errs.append(str(e)))
            p.on('response',lambda r:errs.append(r.url[:120]) if r.status>=400 else None)
            return context,p
        def drafts(p):
            urls=p.evaluate("performance.getEntriesByType('resource').map(r=>r.name)")
            return {url.rsplit('/',1)[-1] for url in urls if '/texts/' in url and url.endswith('.json') and not url.endswith('/index.json')}
        def volumes(*langs):
            return {lang+str(v)+'.json' for lang in langs for v in (1,2,3,4)}
        context,p=fresh_reader()
        p.goto(root+'?lang=zh#read/v2-37/17')
        p.wait_for_selector('[data-block="17"].located')
        assert drafts(p)==volumes('zh'),drafts(p)
        trigger(p,'[data-settings]')
        # A failed translation request must preserve the page and be retryable.
        missing=root+'texts/en1.json'
        p.route(missing,lambda route:route.abort())
        p.locator('.settings input[type=checkbox]').last.click()
        p.wait_for_selector('.toast')
        p.wait_for_function("() => document.querySelector('.toast')?.innerText.includes('重试')")
        assert p.locator('#reader').get_attribute('data-dual')=='false'
        assert p.locator('[data-block="17"].located').count()==1
        p.unroute(missing)
        p.locator('.settings input[type=checkbox]').last.click()
        p.wait_for_selector('[data-block="17"] .parallel[lang=en]')
        assert drafts(p)==volumes('zh','en'),drafts(p)
        p.locator('.settings button').filter(has_text='日本語').click()
        p.wait_for_selector('[data-block="17"] .parallel[lang^=ja]')
        assert drafts(p)==volumes('zh','en','ja'),drafts(p)
        p.wait_for_timeout(340)
        p.reload()
        p.wait_for_selector('[data-block="17"] .parallel[lang^=ja]')
        assert drafts(p)==volumes('zh','ja'),drafts(p)
        no_errors(errs,p)
        context.close()
        context,p=fresh_reader()
        p.goto(root+'?lang=ja')
        p.wait_for_selector('.frontcover')
        assert drafts(p)==volumes('zh','ja'),drafts(p)
        for w,h,name in ((1240,800,'before'),(390,844,'before-pocket')):
            p.set_viewport_size(dict(width=w,height=h))
            p.wait_for_function("""name=>getComputedStyle(document.querySelector('.cover-print')).backgroundImage.includes('/'+name+'.webp')""",arg=name)
            p.evaluate("document.fonts.ready")
            p.wait_for_function("""name=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('/'+name+'.webp')&&r.decodedBodySize>0)""",arg=name)
        trigger(p,'[data-cover=library]')
        p.locator('.subject-select select').select_option('world')
        trigger(p,'[data-start-theme=world]')
        p.wait_for_selector('#reader[data-article="v4-68"] .study[open]')
        trigger(p,'.brand')
        p.wait_for_selector('[data-cover=resume]')
        trigger(p,'[data-cover=resume]')
        p.wait_for_selector('#reader[data-article="v4-68"] .study[open]')
        no_errors(errs,p)
        context.close()
        # A fresh visitor sees "Read", while a returning visitor sees "Resume".
        context,p=fresh_reader()
        p.goto(root+'?lang=ja#walk/chair/2')
        check_page(p,'chair',2)
        assert p.get_attribute('#folio','lang').startswith('ja')
        trigger(p,'[data-tool=read]')
        check_read(p,'v1-02',75)
        assert p.evaluate("document.querySelector('.front-scene img').naturalWidth>200")
        assert p.evaluate("typeof window.__BOOK__==='undefined'")
        open_desk(p,'route')
        assert p.locator('[data-to]').count()==21
        trigger(p,'[data-to=lights]')
        trigger(p,'.stop',2)
        check_page(p,'lights',2)
        journal(p,'ja')
        no_errors(errs,p)
        context.close()
        for language, path in [('zh','index'),('en','en'),('ja','ja')]:
            context,p=fresh_reader()
            p.set_viewport_size(dict(width=320,height=568))
            p.goto(root+'guide/'+path+'.html')
            assert p.locator('article').count()==159
            assert not drafts(p)
            assert p.evaluate("Array.from(document.links).every(a=>a.href.startsWith(new URL('../',location.href).href))")
            p.locator('#type').select_option('land')
            p.locator('#v2-37 .enter').click()
            p.wait_for_selector('#reader[data-article="v2-37"] .study[open]')
            assert p.get_attribute('#folio','lang').startswith(language)
            assert drafts(p)==volumes('zh',language)
            no_errors(errs,p)
            context.close()
        print('SITE','ZIP, subdirectory, both covers, three guides, selective draft loading, failure/retry, JA and illustrated journal OK')


def map_walk(b):
    for lang,w,h in [('zh',1440,900),('en',390,844),('ja',834,1050)]:
        c,p,errs=load(b,w,h,lang,'walk/land/1',still=True)
        open_desk(p,'map')
        assert p.input_value('.mapdate select')=='feb48'
        assert p.input_value('.power-choice select')=='west'
        shot(p,f'{lang}-{w}-feb48')
        trigger(p,'.mapmodes button',1)
        assert p.locator('.wipe-layer').count()
        shot(p,f'{lang}-{w}-feb48-jan49')
        trigger(p,'.mapmodes button',1)
        stats=p.evaluate("""async()=>{
            const q=s=>document.querySelector(s),qa=s=>Array.from(document.querySelectorAll(s))
            const next=()=>new Promise(requestAnimationFrame)
            const set=async(box,opt)=>{box.value=opt;box.dispatchEvent(new Event('change',{bubbles:true}));await next();await next()}
            let seen=0,checked=0,fail=[],groups={},colors={}
            for(const option of qa('.mapdate option')){
                const date=option.value
                await set(q('.mapdate select'),date)
                if(!q('svg.cartography'))throw Error('map not shown at '+date)
                for(const [k,group] of qa('.power-choice option').entries()){
                    await set(q('.power-choice select'),group.value)
                    const box=q('.power-detail')
                    const t=box.innerText
                    if(!t||/undefined|NaN/.test(t)||!q('.power-detail h3')||q('.power-choice select').value!=group.value)fail.push([date,group.value])
                    seen++
                }
                groups[date]=qa('.power-choice option').map(x=>x.value)
                for(const button of qa('.families button')){
                    button.click();await next()
                    if(button.getAttribute('aria-pressed')!=='true'||!q('.power-detail h3'))fail.push([date,'missing family'])
                    colors[button.querySelector('i').dataset.tone]=button.style.getPropertyValue('--tone')
                    button.click();await next()
                    checked++
                }
                for (const n of qa('.desk-body,.mapdate,.mapmodes,.families,.power-detail,.power-choice')){
                   if(n.scrollWidth>n.clientWidth+4)fail.push([date,n.className,n.scrollWidth,n.clientWidth])
                }
            }
            return {seen,checked,groups,colors,fail}
        }""")
        log('atlas-'+lang,stats)
        print('ATLAS',lang,len(stats['groups']),stats['seen'],stats['checked'],stats['colors'],stats['fail'][:4],flush=True)
        assert len(stats['groups'])==30
        ok(stats['fail'])
        close_desk(p)
        for part,date in [('read/v1-11/4','nov33'),('read/v1-14/0','dec36'),('read/v2-25/0','nov39'),('read/v2-33/3','mar40'),('read/v2-38/1','jan41'),('read/v4-12/7','jan46'),('read/v4-12/0','jul46'),('read/v4-20/4','may47'),('read/v4-43/0','dec48'),('walk/practice/1','xun30'),('walk/observer/2','sep44'),('walk/print/2','print'),('walk/lights/0','may49'),('read/v4-28/1','feb48'),('read/v3-19/2','sep44'),('read/v4-62/3','may49')]:
            seek(p,part)
            open_desk(p,'map')
            assert p.input_value('.mapdate select')==date,(part,p.input_value('.mapdate select'))
            assert p.inner_text('.time-match strong')
            if part.startswith('read'):
                assert '§' in p.inner_text('.time-match span')
            if part in ('read/v2-25/0','read/v2-38/1','read/v4-20/4','read/v4-43/0'):
                assert p.input_value('.power-choice select')=={'nov39':'surgeon39','jan41':'renew41','may47':'food47','dec48':'letter48'}[date]
                shot(p,f'{lang}-{w}-map-{date}')
            if date in ('mar40','jan46'):
                trigger(p,'.mapmodes button',1)
                assert p.locator('.wipe-layer').count()
                shot(p,f'{lang}-{w}-compare-{date}')
            close_desk(p)
        seek(p,'walk/war/1')
        trigger(p,'.date-buttons button',2)
        pin=p.locator('.wipe-layer>.print-map .chart-point[data-name="junction"]').first
        pin.click()
        p.wait_for_selector('#desk')
        assert p.input_value('.mapdate select')=='may38'
        assert p.input_value('.power-choice select')=='junction'
        no_errors(errs,p)
        c.close()

def paired(b):
    for lang,w,h in [('zh',1440,900),('en',390,844),('ja',390,844)]:
        c,p,errs=load(b,w,h,lang,'read/v1-09/0',still=True)
        check_read(p,'v1-09',0)
        shot(p,f'{lang}-{w}-introduction')
        trigger(p,'.fold-handle')
        shot(p,f'{lang}-{w}-both')
        assert p.locator('.fold').bounding_box()['y']<180,p.locator('.fold').bounding_box()
        trigger(p,'.leaf-tools button')
        assert p.locator('[data-leaf]').first.get_attribute('data-leaf')=='v1-09/9'
        trigger(p,'.leaf-source')
        check_read(p,'v1-09',9)
        trigger(p,'.book-foot .first')
        check_read(p,'v1-09',0)
        seek(p,'read/v1-12/0')
        trigger(p,'.fold-handle')
        trigger(p,'.leaf-source',1)
        check_read(p,'v1-01',3)
        p.go_back()
        check_read(p,'v1-12',0)
        print('PAIRED',lang,w,'fold, swap, linked work, return OK',flush=True)
        no_errors(errs,p)
        c.close()

def sketches(b):
    for lang,w,h in [('zh',1440,900),('en',390,844),('ja',390,844),('en',320,600)]:
        c,p,errs=load(b,w,h,lang,'read/v2-33/0',still=True)
        for id,at,plate in [('v2-33',3,'council'),('v3-12',3,'grain'),('v4-30',1,'counts'),('v4-45',2,'years')]:
            seek(p,'read/'+id+'/0')
            trigger(p,'.sketch-link')
            el=p.locator('[data-sketch="'+plate+'"]')
            # The diagram opens on toggle, then takes focus after layout.
            # A fixed delay can sample the still-collapsed page under load.
            p.wait_for_function("""kind=>{
                const sheet=document.querySelector('[data-sketch="'+kind+'"][open]')
                if(!sheet || document.activeElement!==sheet.querySelector('summary'))return false
                const offset=sheet.getBoundingClientRect().top-sheet.closest('#pages').getBoundingClientRect().top
                return offset>=0 && offset<=20
            }""",arg=plate,timeout=3200)
            assert 0<=el.bounding_box()['y']<186,(id,el.bounding_box())
            if plate=='council':
                trigger(p,'[data-option=later]',1)
                trigger(p,'[data-option=tuition]',2)
                assert p.locator('.vote-arm[data-up=true]').count()==7
            if plate=='grain':
                trigger(p,'[data-option=grain-year]',1)
                assert len(p.locator('.grain-bag').all())==20
            if plate=='counts':
                trigger(p,'[data-option=register]',1)
                assert p.locator('.fraction[data-over=true] strong').inner_text()=='10.5%'
            if plate=='years':
                trigger(p,'[data-option=projection]',1)
                assert '1949.11' in p.locator('.month-chart output').text_content()
            res=p.evaluate("""()=>['#reader','#pages','.bound','.sketch','.respond','.sketch-drawing'].flatMap(selector=>[...document.querySelectorAll(selector)].filter(a=>a.scrollWidth>a.clientWidth+3).map(a=>[selector,a.scrollWidth,a.clientWidth]))""")
            assert not res,(lang,w,id,res)
            shot(p,f'{lang}-{w}-diagram-{plate}')
            trigger(p,'.sketch footer button')
            check_read(p,id,at)
            assert not p.locator('details.sketch[open]').count()
        for id in ('v3-05','v4-40'):
            seek(p,'read/'+id+'/0')
            assert not p.locator('.sketch-link').count()
            trigger(p,'.study>summary')
            p.wait_for_selector('.study[open] .print-entry')
            assert p.locator('.study .print-entry').count() >= 2
            assert not p.locator('.study button[aria-pressed],.study input,.study textarea').count()
            trigger(p,'.study [data-source-line]')
            p.wait_for_selector('[data-cross-return]')
            trigger(p,'[data-cross-return]')
            p.wait_for_selector('.study[open] [data-source-line]:focus')
            trigger(p,'.study .study-controls button')
            p.wait_for_selector('.study[open]',state='detached')
        no_errors(errs,p)
        c.close()
        print('SKETCHES',lang,w,'four diagrams and two document comparisons, exact return OK',flush=True)

def navigation(b):
    for lang,w,h in [('en',390,844),('zh',320,650),('ja',768,1024)]:
        c,p,errs=load(b,w,h,lang,'read/v4-06/10',still=True)
        check_read(p,'v4-06',10)
        assert '1945' in p.inner_text('.pocket small') and '1' in p.inner_text('.pocket small')
        assert p.locator('[data-back] .scene-long').inner_text() in ['A letter home','一封家书','家への手紙']
        assert p.locator('[data-back] .scene-short').is_visible() or p.locator('[data-back] .scene-long').is_visible()
        shot(p,f'{lang}-{w}-note-return')
        open_desk(p,'map')
        assert p.is_visible('[data-tool=resume]')
        p.go_back()
        p.wait_for_selector('#desk',state='detached')
        check_read(p,'v4-06',10)
        p.go_forward()
        p.wait_for_selector('#desk')
        trigger(p,'[data-tool=resume]')
        check_read(p,'v4-06',10)
        assert not p.locator('#desk').count()
        open_desk(p,'route')
        trigger(p,'[data-to=chair]')
        check_page(p,'chair',0)
        for step in (1,2,3):
            trigger(p,'.forward')
            p.wait_for_timeout(590)
            check_page(p,'chair',step)
        trigger(p,'.forward')
        check_page(p,'salt',0)
        assert p.locator('.subline').count()
        seek(p,'walk/talks/1')
        trigger(p,'.rubber button',1)
        open_desk(p,'journal')
        trigger(p,'#desk .inline-ref')
        assert '§ 11' in p.inner_text('#desk'),p.inner_text('#desk')[:320]
        p.go_back()
        p.wait_for_selector('#desk',state='detached')
        check_page(p,'talks',1)
        no_errors(errs,p)
        c.close()
        print('NAV',lang,w,'article context, drawer history, stepper, dynamic note OK',flush=True)

def citations(b):
    for lang,w,h in [('zh',1440,900),('ja',390,844),('en',390,844)]:
        c,p,errs=load(b,w,h,lang,'read/v1-15/6',still=True)
        total={'shifted':0,'missing':0}
        for name,at in [('v1-15',6),('v2-04',0),('v2-23',90)]:
            seek(p,f'read/{name}/{at}')
            p.wait_for_selector('#reader[data-article="'+name+'"]')
            counts=p.evaluate("""async ()=>{
              const q=s=>document.querySelector(s)
              const wait=()=>new Promise(requestAnimationFrame)
              const settled=async f=>{let n=0;while(!f()&&n++<100)await wait();if(n>=100)throw Error('citation state did not settle')}
              let counts={shifted:0,missing:0}
              const hash=location.hash
              const notes=Array.from(document.querySelectorAll('.foot-ref[data-match=missing],.foot-ref[data-match=shifted]'))
              for(const el of notes){
                el.click()
                await settled(()=>q('.citation-check'))
                const d=q('.citation-check')
                if(el.dataset.match!==d.dataset.status||!d.querySelector('b').textContent.includes(el.textContent))throw Error(d.textContent)
                if(d.scrollWidth>d.clientWidth+3||!q('.note-extract'))throw Error('margin overflow')
                if(!!q('[data-notes-start]')!==(el.dataset.match==='missing'))throw Error('wrong endnote action')
                counts[d.dataset.status]++
                q('#desk .close').click()
                await settled(()=>!q('#desk')&&!history.state?.woodcut)
                if(location.hash!==hash)throw Error('lost article')
              }
              return counts
            }""")
            for k,n in counts.items():total[k]+=n
        assert total=={'shifted':24,'missing':5},(lang,total)
        trigger(p,'[data-block="90"] .foot-ref[data-match=missing]')
        shot(p,f'{lang}-{w}-variant')
        first=int(p.locator('.text-block.foot').first.get_attribute('data-block'))
        trigger(p,'[data-notes-start]')
        check_read(p,'v2-23',first)
        no_errors(errs,p)
        c.close()
        print('CITATIONS',lang,total,'margin and route OK',flush=True)

def chapter_index(b):
    for lang,w,h in [('zh',1440,900),('en',390,844),('en',320,600),('ja',390,844),('zh',844,390)]:
        c,p,errs=load(b,w,h,lang,'walk/chair/0',still=True)
        open_desk(p,'route')
        assert p.locator('.chapter-index button').count()==4
        for i in [1,3,2,0]:
            trigger(p,f'[data-chapter-jump="{i}"]')
            focus=p.locator(f'[data-chapter="{i}"]')
            pin=p.locator('.chapter-index')
            top=focus.bounding_box()['y']-pin.bounding_box()['y']-pin.bounding_box()['height']
            assert -1<=top<36,(lang,w,i,top)
            assert p.get_attribute(f'[data-chapter-jump="{i}"]','aria-current')=='location'
            assert p.url.endswith('walk/chair/0')
            if i==2: shot(p,f'{lang}-{w}-chapters')
            over=p.evaluate("""()=>[...document.querySelectorAll('.chapter-index,.chapter-index button,.route-row,.route-list,.desk-body')].filter(x=>x.scrollWidth>x.clientWidth+3).map(x=>[x.className,x.scrollWidth,x.clientWidth])""")
            assert not over,(lang,w,i,over)
        trigger(p,'[data-chapter-jump="1"]')
        trigger(p,'[data-to="mill"]')
        check_page(p,'mill',0)
        assert p.inner_text('.rubric span:first-child')=='1925.05.15'
        trigger(p,'.forward')
        check_page(p,'mill',1)
        assert p.inner_text('.rubric span:first-child')=='1925.05.30'
        open_desk(p,'route')
        assert p.get_attribute('[data-chapter-jump="1"]','aria-current')=='location'
        close_desk(p)
        check_page(p,'mill',1)
        no_errors(errs,p)
        c.close()
        print('CHAPTERS',lang,w,'four jumps, time and return OK',flush=True)

def gallery(b):
    url=Path('folio/实机预览.html').resolve().as_uri()
    for w,h in [(1440,900),(1280,720),(390,844),(320,600)]:
        c=b.new_context(offline=True,viewport={'width':w,'height':h},locale='zh-CN',reduced_motion='reduce')
        p=c.new_page()
        p.set_default_timeout(8000)
        errs=[]
        p.on('pageerror',lambda e:errs.append(str(e)))
        p.on('requestfailed',lambda r:errs.append(r.url[:115]))
        p.goto(url)
        p.evaluate("document.fonts.ready")
        changes=p.locator('nav button')
        count=changes.count()
        assert count==17,count
        for n in range(count):
            if n:p.keyboard.press('ArrowRight')
            p.wait_for_function("n=>location.hash==='#'+n&&[...document.querySelectorAll('figure img')].every(img=>img.complete&&img.naturalWidth>200)",arg=n+1)
            assert p.locator('#open').get_attribute('href').startswith('../落笔之前·木刻版.html?lang=')
            assert p.inner_text('#title') and p.inner_text('#lead') and not errs,errs
            width,height=p.evaluate("()=>[document.body.scrollWidth,document.body.scrollHeight]")
            assert width<=w+2,(w,h,n,width)
            if n in [1,16] and w in [1440,390]:shot(p,f'gallery-{w}-{n+1}')
        p.keyboard.press('ArrowLeft')
        trigger(p,'nav button',4)
        p.locator('#open').click()
        check_page(p,'print',0)
        no_errors(errs,p)
        c.close()
        print('GALLERY',w,h,count,'frames and jump OK',flush=True)

def main(args):
    targets=args or ['text','matrix','flows','site']
    with sync_playwright() as pw:
        b=get_browser(pw)
        try:
            langs=[x for x in targets if x in ['zh','en','ja']] or ['zh','en','ja']
            if 'text' in targets:
                for lang in langs:all_text(b,lang)
            if 'matrix' in targets:
                problems=[]
                for lang,w,h in [('zh',1440,900),('en',1280,720),('ja',834,1050),('zh',390,844),('en',390,844),('ja',390,844),('en',320,600),('ja',1024,768)]:
                    if lang not in langs:continue
                    result=wide_matrix(b,lang,w,h,(w>=1180 or w==390))
                    problems.extend(result['alerts']+result['failures'])
                ok(problems)
            if 'flows' in targets:flows(b)
            if 'legacy' in targets or not args:
                for lang in langs:legacy_journal(b,lang)
            if 'reading' in targets:reading(b)
            if 'mobile' in targets:reading(b,'ja',390,844)
            if 'motion' in targets:motion(b)
            if 'journeys' in targets:journeys(b)
            if 'site' in targets:site(b)
            if 'maps' in targets or not args:map_walk(b)
            if 'paired' in targets or not args:paired(b)
            if 'sketches' in targets or not args:sketches(b)
            if 'navigation' in targets or not args:navigation(b)
            if 'citations' in targets or not args:citations(b)
            if 'chapters' in targets or not args:chapter_index(b)
            if 'gallery' in targets or not args:gallery(b)
        finally:b.close()

if __name__=='__main__':
    if sys.argv[1:2]==['pocket']:phone_text(sys.argv[2:])
    else:main(sys.argv[1:])
