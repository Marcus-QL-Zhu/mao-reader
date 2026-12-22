"""Get OFL Noto font files and retain only glyphs used by this edition."""
from pathlib import Path
import hashlib,requests,time,sys
from concurrent.futures import ThreadPoolExecutor
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
fonts={'SC':(25125512,'eab063faf229160a52d3760f5555150e4eb9e5bf'),'JP':(13574352,'bd98d809e02880e32f20f1f2a91ef97854f52f57')}
def get_font(lang):
    n,sha=fonts[lang]
    url=f'https://raw.githubusercontent.com/google/fonts/main/ofl/notoserif{lang.lower()}/'
    name=f'NotoSerif{lang}%5Bwght%5D.ttf'
    dest=Path(f'.cache/{lang}.ttf')
    def verify(s):
        return len(s)==n and hashlib.sha1(f'blob {n}\0'.encode()+s).hexdigest()==sha
    other=Path(f'.cache/NotoSerif{lang}.ttf')
    if other.exists() and verify(other.read_bytes()):dest.write_bytes(other.read_bytes())
    if not dest.exists() or not verify(dest.read_bytes()):
        size=1024**2
        def part(i):
            a=i*size;b=min(n,a+size)-1
            p=Path(f'.cache/{lang}.{i}.range')
            if p.exists() and p.stat().st_size==b-a+1:return p
            if other.exists() and other.stat().st_size>b:
                with other.open('rb') as f:
                    f.seek(a);p.write_bytes(f.read(b-a+1))
                return p
            for t in range(5):
                try:
                    s=requests.get(url+name+'?part='+str(i),headers={'Range':f'bytes={a}-{b}'},timeout=(18,40),stream=True)
                    if s.status_code!=206:raise ValueError(s.status_code)
                    data=s.content
                    assert len(data)==b-a+1
                    p.write_bytes(data)
                    return p
                except Exception as e:print(i,str(e)[:80],flush=True);time.sleep(2+t)
            raise ValueError(i)
        with ThreadPoolExecutor(5) as ex:pieces=list(ex.map(part,range((n+size-1)//size)))
        data=b''.join(p.read_bytes() for p in pieces)
        assert verify(data)
        dest.write_bytes(data)
        for p in pieces:p.unlink()
    print('verified',lang,flush=True)
    lic=Path(f'public/fonts/OFL-{lang}.txt')
    if not lic.exists():
        r=requests.get(url+'OFL.txt',timeout=35)
        r.raise_for_status()
        lic.write_bytes(r.content)
def make(lang):
    import string
    chars=set(string.printable+'　、。「」『』〖〗〔〕°·♪—○〇一二三四五六七八九十年初月日第巻卷（）…')
    files=[*Path('src').glob('*.ts*'),Path('public/texts/index.json'),*Path('public/texts').glob(('ja' if lang=='JP' else 'zh')+'*.json')]
    for p in files:chars.update(p.read_text(encoding='utf-8'))
    f=TTFont(f'.cache/{lang}.ttf')
    ids=set(map(ord,chars)) & set(f.getBestCmap())
    sub=subset.Subsetter()
    sub.populate(unicodes=ids);sub.subset(f)
    instantiateVariableFont(f,{'wght':(400,500,900)},inplace=True)
    f.flavor='woff2'
    f.save('public/fonts/'+lang+'.woff2')
    print(lang,len(ids),'glyphs')
if __name__=='__main__':
    for l in fonts:
        if '--download' in sys.argv:get_font(l)
        else:make(l)
