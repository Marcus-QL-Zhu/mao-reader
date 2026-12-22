"""Exercise the woodcut edition locally. External references are never followed."""
from pathlib import Path
import sys,json,re
from look import get_browser,sync_playwright
out=Path('folio/proofs')
out.mkdir(exist_ok=True)
uri=Path('落笔之前·木刻版.html').resolve().as_uri()
def load(browser,w=1440,h=900,lang='zh',start='walk/chair/0',reduced=True,still=False):
    c=browser.new_context(offline=True,viewport={'width':w,'height':h},device_scale_factor=1,locale={'zh':'zh-CN','en':'en-US','ja':'ja-JP'}[lang],reduced_motion='reduce' if reduced else 'no-preference')
    p=c.new_page()
    errs=[]
    p.on('pageerror',lambda e:errs.append(str(e)[:540]))
    p.on('console',lambda m:errs.append(m.text[:430]) if m.type=='error' else None)
    p.on('requestfailed',lambda r:errs.append(r.url[:125]))
    p.set_default_timeout(7000)
    if still:p.add_init_script("window.WebGL2RenderingContext=undefined;")
    p.goto(uri+'#'+start)
    try:
        p.wait_for_selector('#main',timeout=5000)
        p.evaluate("document.fonts.ready")
    except:
        print(errs,flush=True)
        raise
    return c,p,errs
def measure(p):
    return p.evaluate("""()=>Object.fromEntries(Array.from(document.querySelectorAll('body,#mast,#folio,#workspace,#main,#desk,.desk-body,#film,.transport,.stops,.panorama,.script,.script-roll,.frame-print,.map-slot,.book-head,.book-foot,#reader,#pages,.bound,#stage,#page,.front,.paper-controls,.fixed-tools,.mapdate,.mapmodes,.reeltools,.forward,.choices,.choices button')).filter(n=>n.clientWidth&&(n.scrollWidth>n.clientWidth+3||n.scrollHeight>n.clientHeight+5&&!['auto','scroll'].includes(getComputedStyle(n).overflowY))).map(n=>[n.id||n.className,[n.clientWidth,n.scrollWidth,n.clientHeight,n.scrollHeight]]))""")
def seek(p,path):
    r,_,panel=path.partition('+')
    if r and not p.url.endswith('#'+r):
        p.evaluate("s=>{location.hash=s}",r)
        p.wait_for_timeout(110)
    if panel:p.locator('[data-tool="'+panel+'"]').first.click()
    p.wait_for_timeout(240)
    p.evaluate("document.fonts.ready")
    p.wait_for_timeout(170)
def pictures(browser,lang,w,h,states):
    c,p,errs=load(browser,w,h,lang,states[0].split('+')[0])
    for path in states:
        seek(p,path)
        print(path,measure(p),errs,flush=True)
        p.screenshot(path=out/(lang+'-'+str(w)+'-'+path.replace('/','-')+'.png'))
    c.close()
    assert not errs,errs
if __name__=='__main__':
    with sync_playwright() as pw:
        b=get_browser(pw)
        lang,w,h,*states=sys.argv[1:]
        pictures(b,lang,int(w),int(h),states or ['walk/chair/0','walk/chair/3','read/v1-02/75','read/v1-02/75+map'])
        b.close()
