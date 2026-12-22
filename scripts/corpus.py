"""Read the supplied digital text without changing the archive; stable source paragraph addresses."""
import re, json, zipfile, pathlib, unicodedata
ROOT = pathlib.Path(__file__).resolve().parents[1]
RAW = ROOT / 'maoxuan_reader_data.zip'
CACHE=ROOT/'.cache'
OUT=ROOT/'public/texts'
FOCUS=['v1-02','v2-05','v1-17','v2-09','v3-08','v4-06']
def original():
    with zipfile.ZipFile(RAW) as z:
        data=[a for v in range(1,5) for a in json.loads(z.read(f'vol{v}.json'))['articles']]
    assert len(data)==159 and len(set(x['id'] for x in data))==159
    assert sum(len(x['blocks']) for x in data)==5041
    return data
def parts(text,limit=330):
    """Keep short paragraphs intact and split others on punctuation. No dropped characters."""
    pieces=[]
    while len(text)>limit:
        size=min(limit,len(text)//2+60) if len(text)<limit*1.45 else limit
        ends=[m.end() for m in re.finditer('[。！？][”’）】]?|[；]',text[:size]) if m.end()>size*.38]
        if not ends: ends=[m.end() for m in re.finditer('[，：、]',text[:size]) if m.end()>size*.4]
        n=ends[-1] if ends else size
        pieces.append(text[:n])
        text=text[n:]
    if text: pieces.append(text)
    return pieces
def date(s):
    s=s.replace('○','〇').replace('零','〇')
    def numeral(t):
        table='〇一二三四五六七八九'
        if '十' in t:
            l,r=t.split('十')
            return str((table.index(l) if l else 1)*10+(table.index(r) if r else 0))
        return ''.join(str(table.index(c)) for c in t)
    return re.sub(r'[〇一二三四五六七八九十]+',lambda m:numeral(m[0]),s).replace('年','-').replace('月','-').replace('日','').replace('-、','/').rstrip('-')
def key(article,n,j,lang):
    return f"{article['id']}/{n}/{j}/{lang}"
def todo():
    items=original()
    items.sort(key=lambda a:FOCUS.index(a['id']) if a['id'] in FOCUS else 100)
    for article in items:
        for n,b in enumerate(article['blocks']):
            for j,s in enumerate(parts(b['text'])):
                for lang in ['en','ja']: yield key(article,n,j,lang),s,lang
def write(name,data):
    (OUT/name).write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
def export():
    OUT.mkdir(parents=True,exist_ok=True)
    titles={}
    if (ROOT/'scripts/titles.txt').exists():
        for line in (ROOT/'scripts/titles.txt').read_text(encoding='utf-8').splitlines():
            if line.strip():
                aid,en,ja=line.split('|')
                titles[aid]=[en,ja]
    alltext=original()
    index=[]
    for a in alltext:
        i=a['id']
        index.append({'id':i,'titles':[a['title']]+titles.get(i,[a['title'],a['title']]),'date':date(a['date']),'vol':a['volume'],'order':a['order'],'chars':a['charCount'],'urls':a['sourceUrls']})
    write('index.json',index)
    for vol in range(1,5):
        write(f'zh{vol}.json',{a['id']:[[b['t'],b['text']] for b in a['blocks']] for a in alltext if a['volume']==vol})
    print(len(alltext),'articles,',len(titles),'titles,',sum(1 for _ in todo()),'translation segments incl. both languages')
if __name__=='__main__':export()
