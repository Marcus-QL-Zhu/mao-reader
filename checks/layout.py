"""Responsive regression matrix for the packaged file. Saves selected states for inspection."""
from look import *
import itertools
pages=['home','thread/mill','thread/lease','thread/lease/table','thread/roll','village','thread/pond','thread/loan','thread/raid','thread/base','thread/council','thread/land','thread/verdict','atlas/jun26','atlas/apr38','library','scene/hunan/0','scene/hunan/1','scene/hunan/4','scene/practice/2','scene/bertram/2','scene/war/2','scene/yanan/1','scene/chongqing/1','crossing/1','crossing/2','dispatch','dispatch/1949','journal','read/v1-01/0','read/v2-05/24','read/v4-52/0']
sizes=[(320,640),(390,844),(768,1024),(1024,768),(1440,900)]
if __name__=='__main__':
    import argparse
    a=argparse.ArgumentParser()
    a.add_argument('--small',action='store_true')
    a.add_argument('--lang',default='zh,en,ja')
    args=a.parse_args()
    errors=[];over=[];count=0
    with sync_playwright() as api:
        browser=get_browser(api)
        for lang in args.lang.split(','):
            ctx=browser.new_context(viewport={'width':1440,'height':900},locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],reduced_motion='reduce',device_scale_factor=1)
            ctx.set_offline(True)
            p=ctx.new_page()
            p.on('pageerror',lambda e:errors.append(str(e)[:250]))
            p.on('console',lambda m:errors.append(m.text[:240]) if m.type=='error' else None)
            p.goto(fileurl(),timeout=25000)
            p.wait_for_selector('main')
            p.evaluate('document.fonts.ready')
            for w,h in ([sizes[0],sizes[3]] if args.small else sizes):
                p.set_viewport_size({'width':w,'height':h})
                for page in pages:
                    count+=1
                    p.evaluate('url=>location.hash=url',page)
                    p.wait_for_timeout(95)
                    p.evaluate('document.fonts.ready')
                    p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
                    problems=p.evaluate("""()=>{
                        const html=document.documentElement;const width=html.clientWidth
                        let problems=[]
                        if(html.scrollWidth>window.innerWidth+2) problems.push(['page',html.scrollWidth])
                        const els='main h1,.paddy-actions,.read-actions,.scene-steps,.read-nav,.step-label,.dossier-body,.features h2,.mainnav,.mast-content,.read-head,.entry-title,.page-top,.paddy-copy,.try-list,.testimony-desk,.case-paper,.trip-bar,.walk-list,.chart-heading,.map-layout,.wire-slip,.stage-tabs,.reader-tools,.market-button,.map-control,.para,.scene-next,.source-list,.lib-search,.front-choices,.front-scenes,.lamp-head,.lamp-ledger,.bags-box,.bag-targets,.offer-house,.extract-btn,.specimen,.cross-tabs'
                        for(const el of document.querySelectorAll(els)){
                            if(el.offsetWidth===0) continue
                            const x=el.getBoundingClientRect()
                            if(!el.closest('.time-row')&&(x.right>width+3||x.left<-3))problems.push([el.className,x.left,x.right])
                            if(el.scrollWidth>el.clientWidth+3&&!el.matches('.read-nav'))problems.push(['inner',el.className,el.innerText?.slice(0,17),el.scrollWidth-el.clientWidth])
                            if(problems.length>=4)break
                        }
                        const hero=document.querySelector('.paddy-actions'),heroBox=document.querySelector('.paddy')
                        if(hero&&hero.getBoundingClientRect().bottom>heroBox.getBoundingClientRect().bottom-5)problems.push(['hero buttons clipped'])
                        const pageText=document.querySelector('main')?.innerText
                        if(!pageText||pageText.includes('undefined')||pageText.includes('NaN'))problems.push(['missing text'])
                        return problems
                    }""")
                    if problems:
                        over.append([lang,w,page,problems]);print('ISSUE',lang,w,page,problems[:2],flush=True)
                    if problems or (w in (390,1440) and (page=='dispatch' or lang=='ja' and page=='crossing/1' or lang=='en' and page=='home')):
                        p.screenshot(path=out/f'{lang}_{w}_{page.replace("/","_")}_layout.png')
                print(lang,w,'done',flush=True)
            ctx.close()
        browser.close()
    print('states',count,'errors',errors[:6],'overflow',len(over))
    assert not errors and not over
