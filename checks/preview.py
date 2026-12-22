"""Collect a finite gallery from local Edge runs for the present release."""
import interaction as ui
from interaction import nav,click,expect,out,newpage,get_browser,sync_playwright
from pathlib import Path
import hashlib
import json
import shutil

ui.errors=[]
ui.network=[]
target=Path('preview/current')
target.mkdir(parents=True,exist_ok=True)
def snap(p,k,selector=None):
    p.evaluate('document.fonts.ready')
    if selector:
        p.locator(selector).first.evaluate('e=>window.scrollTo(0, Math.max(0,e.getBoundingClientRect().top+scrollY-18))')
    p.wait_for_timeout(350)
    p.evaluate("Promise.all(Array.from(document.images).filter(el=>el.loading!=='lazy'||el.getBoundingClientRect().top<innerHeight).map(i=>i.decode()))")
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),k
    p.screenshot(path=target/(k+'.png'))
    print(k,flush=True)

if __name__=='__main__':
    release=hashlib.sha256(Path('落笔之前.html').read_bytes()).hexdigest()
    originals={
        'trial':{'village':'zh_1440_trial_world','replay':'zh_1440_trial_vs'},
        'editorial':{'press':'zh_1440_proof'},
        'sequence':{'lease':'zh_1440_journey_joint','law':'zh_1440_journey_fields','note':'zh_1440_journey_bank'},
        'margins':{'weir':'zh_1440_text_bill','reader':'zh_1440_text_record'}
    }
    for suite,files in originals.items():
        checked=json.loads((Path('review/release')/(suite+'.json')).read_text(encoding='utf8'))
        assert checked['artifacts']['落笔之前.html']==release
        for key,pic in files.items():
            shutil.copyfile(out/(pic+'.png'),target/(key+'.png'))
    with sync_playwright() as api:
        browser=get_browser(api)
        p=newpage(browser,'zh-CN',1440,900)
        snap(p,'cover')
        nav(p,'atlas/jun26/tang','[data-epoch=jun26]')
        snap(p,'armies','.chart-heading')
        nav(p,'atlas/apr38','[data-epoch=apr38]')
        snap(p,'red','.chart-heading')
        click(p,'.chart-switch .secondary')
        p.wait_for_selector('.chart-comparison')
        click(p,'[data-view=may38]')
        expect(p.locator('.chart-note-row span')).to_have_text('1938.05.21')
        snap(p,'compare','.chart-heading')
        nav(p,'thread/mill','.chapter-mill')
        snap(p,'mill')
        p.context.close()
        p=newpage(browser,'en-US',1440,900)
        nav(p,'dispatch/0','.dossier')
        snap(p,'dispatch')
        p.context.close()
        p=newpage(browser,'ja-JP',1440,900)
        nav(p,'crossing/2','.cross-spread')
        snap(p,'tokyo')
        nav(p,'read/v2-05/25','[data-block="25"].highlighted')
        click(p,'.read-actions button',3)
        p.wait_for_selector('.reader.paired')
        snap(p,'parallel')
        p.set_viewport_size({'width':390,'height':844})
        nav(p,'read/v2-05/24','[data-block="24"].highlighted')
        snap(p,'mobile-ja')
        p.context.close()
        p=newpage(browser,'en-US',390,844)
        nav(p,'atlas/apr38','[data-epoch=apr38]')
        snap(p,'mobile-en','.chart-heading')
        p.context.close()
        browser.close()
    assert not ui.errors and not ui.network,(ui.errors,ui.network)
    assert hashlib.sha256(Path('落笔之前.html').read_bytes()).hexdigest()==release
    print('OK. Gallery uses',release)
