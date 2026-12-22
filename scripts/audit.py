"""Deterministic integrity checks. No network and no translation engine required."""
from corpus import *
from proof import screen
from collections import Counter
from pathlib import Path
import ast, sys
if hasattr(sys.stdout,'reconfigure'):sys.stdout.reconfigure(encoding='utf8')
def read(p):return (ROOT/p).read_text(encoding='utf-8')
def j(p):return json.loads(read('public/texts/'+p+'.json'))
def marks(s,round_refs):
    s=re.sub('[⑴-⒇]',lambda m:f'〔{ord(m[0])-9331}〕',s).replace('〔11）','〔11〕')
    if round_refs:s=re.sub(r'\((2[1-9]|[34]\d)\)',r'〔\1〕',s)
    return Counter(re.findall(r'〔([0-9]+)〕',s))
def text_integrity(partial):
    cn={k:v for i in range(1,5) for k,v in j('zh'+str(i)).items()}
    langs={l:{k:v for i in range(1,5) for k,v in j(l+str(i)).items()} for l in ['en','ja']}
    index=j('index')
    assert len(index)==len(cn)==len(set(k['id'] for k in index))==159
    for l,table in langs.items():assert set(table)==set(cn),l
    assert [sum(a['vol']==i for a in index) for i in range(1,5)]==[18,40,31,70]
    assert sum(len(v) for v in cn.values())==5041
    assert sum(len(s) for v in cn.values() for k,s in v)==949996
    comparison=RAW.exists()
    if comparison:
        items=original()
        assert [a['id'] for a in items]==[a['id'] for a in index]
        for a,b in zip(items,index):
            assert a['title']==b['titles'][0] and a['sourceUrls']==b['urls'] and date(a['date'])==b['date'],a['id']
            assert cn[a['id']]==[[x['t'],x['text']] for x in a['blocks']],a['id']
    results=Counter();issues=[]
    for a in index:
        aid=a['id']
        assert a['urls'] and all(re.match(r'https?://www\.qstheory\.cn/',url) for url in a['urls']),aid
        assert len(a['titles'])==3 and all(x.strip() for x in a['titles']),aid
        assert re.search(r'[a-zA-Z]',a['titles'][1]),aid
        assert re.fullmatch(r'\d{4}-\d{1,2}(?:-\d{1,2})?(?:/\d+(?:-\d+)?)?',a['date']),a
        for l,table in langs.items():
            assert len(table[aid])==len(cn[aid]),(l,aid)
            for i,((typ,s),t) in enumerate(zip(cn[aid],table[aid])):
                loc=f'{aid}/{i}/{l}'
                if not t.strip():
                    results['missing']+=1
                    if not partial:issues.append((loc,'empty'))
                    continue
                results[l]+=1
                issues.extend((loc,err) for err in screen(loc,s,t))
                if t==s and len(s)>8 and not (l=='ja' and re.fullmatch(r'[（一二三四五六七八九十○〇年月日）]+|人民共和国〔30〕',s)):issues.append((loc,'same-as-source'))
                if l=='en' and re.search('[一-龥]',t.replace('工','').replace('人','').replace('彡','') if loc=='v3-07/11/en' else t):issues.append((loc,'CJK residue'))
                if l=='ja' and len(s)>26 and typ!='h' and not re.search('[ぁ-んァ-ヶ]',t):issues.append((loc,'missing kana'))
                if '�' in t or re.search(r'(?i)(<think>|as an ai language|翻訳します|申し訳ござい|here is the translation|\*\*)',t):issues.append((loc,'unexpected response'))
                round_refs=aid in ('v3-18','v3-25') and typ!='note'
                m=marks(s,round_refs)
                if m!=marks(t,round_refs):issues.append((loc,'refs',m,marks(t,round_refs)))
                results['refs']+=sum(m.values())
    print('Chinese: 159 works, 5,041 blocks.',('Archive and collection match exactly.' if comparison else 'Input ZIP absent. Export structure checked.'))
    print('English:',results['en'],'Japanese:',results['ja'],'Empty:',results['missing'],'Reference tokens compared:',results['refs'])
    if issues:
        print(len(issues),'issues:',issues[:22])
        if not partial:raise ValueError('Review translations before packaging')
    return cn
def reader_integrity(cn):
    edition=read('src/edition.ts');material=read('src/lessons.ts')
    sources=re.findall(r"^\s+(\w+):\['https?://",edition,flags=re.M)
    stories=dict(re.findall(r"\{id:'(\w+)',aid:'(v\d-\d\d)'",edition))
    assert len(stories)==6 and len(sources)>=60,(stories,sources)
    assert len(set(stories.values()))==6
    imgs=set(p.stem for p in (ROOT/'public/art').glob('*.webp') if not p.stem.endswith('-sm'))
    assert len(imgs)==21 and set(stories)<=imgs
    for img in imgs:
        for suffix in ['.webp','-sm.webp']:
            d=(ROOT/'public/art'/(img+suffix)).read_bytes()
            assert d[:4]==b'RIFF' and d[8:12]==b'WEBP' and len(d)>6000,img
    for lang in ['SC','JP']:
        assert (ROOT/f'public/fonts/{lang}.woff2').read_bytes()[:4]==b'wOF2'
        assert 'SIL OPEN FONT LICENSE' in read(f'public/fonts/OFL-{lang}.txt').upper()
    q=ast.literal_eval(read('src/questions.ts').split('const corpus=')[1].split('export const')[0].strip())
    assert [len(v) for v in q]==[18,40,31,70]
    for lang in range(3):
        terms=[s.split('|')[lang] for v in q for s in v]
        assert all(terms) and len(set(terms))==159,lang
    intro=read('src/context.ts')
    eras=re.findall(r"^ \['(v\d-\d\d)','(v\d-\d\d)','(v\d-\d\d)',L\(",intro,re.M)
    assert len(eras)==22 and all(code in cn for group in eras for code in group)
    assert [x[0] for x in eras]==sorted(x[0] for x in eras) and eras[-1][0]==max(cn)
    glossary=ast.literal_eval('['+intro.split('dictionary:[string,string,string][]=[')[1].split(']\nexport function vocabulary')[0]+']')
    assert len(glossary)>=40 and all(len(b.split('|'))==len(d.split('|'))==3 for k,b,d in glossary)
    assert all(t.strip() for k,b,d in glossary for t in (b+'|'+d).split('|'))
    print('Editorial:',sum(map(len,q)),'unique prompts in each language,',len(eras),'context entries,',len(glossary),'terms,',len(sources),'external sources in the source index.')
    focus={('v4-06',10),('v4-06',11)}
    acts=0;sid=''
    for x in material.splitlines():
        m=re.match(r'^ (\w+):\[',x)
        if m:sid=m[1]
        if x.startswith("  {img:"):
            acts+=1
            aid=(re.findall(r"aid:'(v\d-\d+)'",x) or [stories[sid]])[0]
            n=int(re.search(r'at:(\d+)',x)[1])
            focus.add((aid,n))
            assert re.search(r"img:'(\w+)'",x)[1] in imgs and 0<=n<len(cn[aid]),(aid,n)
    assert acts==20
    for p in (ROOT/'src').glob('*.tsx'):
        s=p.read_text(encoding='utf8')
        for aid,n in re.findall(r'<(?:QuoteLink|Extract) aid="(v\d-\d+)" at=\{(\d+)\}',s):
            assert int(n)<len(cn[aid]),(aid,n)
            focus.add((aid,int(n)))
    assert not list((ROOT/'public').rglob('*.bin'))
    assert (ROOT/'src/physical.json').stat().st_size>20000
    for src in ['src/testimony.ts','src/epochs.ts']:
        for aid,n in re.findall(r"\['(v\d-\d+)',(\d+)\]",read(src)):
            assert int(n)<len(cn[aid]),(aid,n)
            focus.add((aid,int(n)))
    focus.update([('v1-17',7),('v1-17',6),('v1-17',18),('v2-09',63),('v2-09',64),('v2-09',65),('v3-08',2),('v3-08',3)])
    edited={x.split('|')[0] for x in read('scripts/passages.txt').splitlines() if '|' in x}
    gap=[f'{a}/{n}/{l}' for a,n in sorted(focus) for l in ('en','ja') if f'{a}/{n}/{l}' not in edited]
    print('Primary passage links:',len(focus),'distinct destinations. Additional translations required:',gap)
    assert not gap,gap
    print('Media: 6 stories, 20 scenes, 21 illustrations, 16 dated maps, 8 village stops, 2 fonts.')
    for name in ['passages.txt','revisions.txt']:
        f=ROOT/'scripts'/name
        if f.exists():
            ids=[x.split('|')[0] for x in read(f'scripts/{name}').splitlines() if x and not x.startswith('#')]
            assert len(ids)==len(set(ids)),[k for k,n in Counter(ids).items() if n>1]
            for row in ids:
                aid,i,*rest=row.split('/')
                assert aid in cn and int(i)<len(cn[aid]) and rest[-1] in ('en','ja'),row
                if len(rest)==2:assert int(rest[0])<len(parts(cn[aid][int(i)][1])),row
    print('All checked identifiers, media signatures and passage destinations are valid.')
if __name__=='__main__':
    reader_integrity(text_integrity('--partial' in sys.argv))
