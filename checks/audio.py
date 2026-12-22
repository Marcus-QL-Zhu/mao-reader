"""Measure the browser's own ambience graph. Check speech dispatch without speaking over the user's speakers."""
from look import *
from playwright.sync_api import expect
instrument="""
window.taps=[]
const actual=AudioNode.prototype.connect
AudioNode.prototype.connect=function(dest,...rest){
 if(dest===this.context.destination){
    const meter=this.context.createAnalyser()
    meter.fftSize=4096
    actual.call(this,meter)
    window.taps.push(meter)
 }
 return actual.call(this,dest,...rest)
}
window.testAudio=()=>{
 const el=taps.at(-1)
 if(!el)return 0
 const values=new Float32Array(el.fftSize)
 el.getFloatTimeDomainData(values)
 return Math.max(...values.map(x=>Math.abs(x)))
}
window.sent=[];window.stops=0
window.SpeechSynthesisUtterance=class {constructor(text){this.text=text}}
window.hasLocal=false
const speech=new EventTarget()
speech.getVoices=()=>['zh-CN','ja-JP','en-US'].flatMap(lang=>[false,...(hasLocal?[true]:[])].map(localService=>({lang,localService})))
speech.speak=(u)=>sent.push(u)
speech.cancel=()=>stops++
Object.defineProperty(window,'speechSynthesis',{value:speech})
"""
if __name__=='__main__':
    errors=[]
    with sync_playwright() as pw:
        browser=get_browser(pw)
        try:
            ctx=browser.new_context(locale='en-US',reduced_motion='reduce',viewport={'width':1400,'height':900})
            ctx.set_offline(True)
            ctx.add_init_script(instrument)
            p=ctx.new_page()
            p.on('pageerror',lambda e:errors.append(str(e)))
            p.on('request',lambda r:errors.append(r.url[:110]) if r.url.startswith('http') else None)
            p.set_default_timeout(6000)
            p.goto(fileurl(),timeout=25000)
            p.wait_for_selector('.paddy')
            assert p.evaluate('taps.length')==0
            p.locator('.sound').click()
            p.wait_for_function('testAudio()>.0005')
            peak=p.evaluate('testAudio()')
            assert 0<peak<1,peak
            p.evaluate("location.hash='scene/war'")
            p.wait_for_function("taps.length===2 && taps[0].context.state==='closed' && testAudio()>.0005")
            p.locator('.sound').click()
            p.wait_for_function("taps.every(t=>t.context.state==='closed')")
            print('Pass: silent on load, live Web Audio output, context change, stop and release.')
            p.evaluate("location.hash='read/v2-05/24'")
            btn=p.locator('.read-actions button').nth(2)
            btn.click()
            expect(p.locator('.toast')).to_contain_text('no local voice')
            assert p.evaluate('sent.length')==0
            p.evaluate("hasLocal=true;speechSynthesis.dispatchEvent(new Event('voiceschanged'))")
            for i,lang in [(1,'en'),(2,'ja'),(0,'zh')]:
                p.locator('.languages button').nth(i).click()
                p.wait_for_timeout(250)
                btn.click()
                expect(btn).to_have_class('icon active')
                item=p.evaluate("()=>{const u=sent.at(-1);return [u.lang,u.voice.localService,u.text.trim()]}")
                assert item[0].startswith(lang) and item[1] and item[2],item
                assert item[2] in p.locator('.vocal .para').first.text_content(),item
                n=p.evaluate('sent.length')
                btn.click()
                p.evaluate('sent.at(-1).onend()')
                assert p.evaluate('sent.length')==n
            assert p.evaluate('stops')>=3
            assert not errors,errors
            print('Pass: simulated voice list, offline voice selection in three languages, remote voice rejected, stop ignores queued callbacks.')
        finally:browser.close()
