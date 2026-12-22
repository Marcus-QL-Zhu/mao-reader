"""Assemble per-paragraph drafts. Keep the Chinese text from the archive immutable."""
from translation import *
from numerals import larger_numbers
import string
from pathlib import Path
def load_rules():
    tdir=ROOT/'scripts'/'glossary.json'
    if tdir.exists():return json.loads(tdir.read_text(encoding='utf-8'))
    def mapping(file):
        f=CACHE/'pydeps'/'opencc'/'dictionary'/(file+'.txt')
        return dict((i.split('\t')[0],i.split('\t')[1].split(' ')[0]) for i in f.read_text(encoding='utf8').splitlines() if i and not i.startswith('#'))
    st,jp=mapping('STCharacters'),mapping('JPVariants')
    conv={k:jp.get(v,v) for k,v in st.items() if not k.encode('cp932',errors='ignore') and v!=k}
    conv.update({k:v for k,v in jp.items() if not k.encode('cp932',errors='ignore')})
    conv.update(dict(zip('众蔣乡鄉巢阎宁余国里贝台沪晋赣','衆蒋郷郷巣閻寧余国里貝台滬晋贛')))
    return conv
def read_revisions(path):
    p=ROOT/'scripts'/path
    if not p.exists():return {}
    return {r.split('|',1)[0]:r.split('|',1)[1] for r in p.read_text(encoding='utf-8').splitlines() if r.strip() and not r.startswith('#')}
def revised(t,lang,chars,s,anchor):
    if lang=='ja':
        t=t.translate(chars)
        if '马克思' in s and '马歇尔' not in s:
            t=re.sub('マーシャル|マーケス|マールクス?|マックス|馬克思|马克思|マルックス','マルクス',t)
        t=t.replace('マルクスズム','マルクス主義')
        if '恩格斯' in s:t=t.replace('エンゲス','エンゲルス')
        if '列宁' in s:t=re.sub('列寧|列宁','レーニン',t)
        if '罗斯福' in s:t=re.sub('ロス福|羅斯福|ローズベルト','ルーズベルト',t)
        if '丘吉尔' in s:t=re.sub('丘吉ル|丘吉爾','チャーチル',t)
        if '杜鲁门' in s:t=re.sub('杜魯門|杜鲁門|トルマン|トランプ|杜ル門|ドゥーラム','トルーマン',t)
        if '蒋介石' in s:t=re.sub('蔣中正|蒋中正|チャオチャン','蒋介石',t)
        if '艾奇逊' in s:t=re.sub('エイジソン|エイツン|エイチソン|アッチソン','アチソン',t)
        if '司徒雷登' in s:t=re.sub('スチュ(?:ーラン|アート)・(?:レイ?デン|レドン)|司徒雷登','スチュアート',t)
        if '墨索里尼' in s:t=t.replace('ミソリニ','ムッソリーニ')
        if '白劳德' in s:t=t.replace('白勞德','ブラウダー').replace('トランス・制度','トラスト制度').replace('デハラン','テヘラン')
        if '斯大林' in s:t=re.sub('ス大林|斯大林','スターリン',t)
        if '赫尔利' in s:t=re.sub('ヘルリー?|ハーリー|ハーレイ|赫爾利','ハーレー',t)
        for a,b in [('國民黨','国民党'),('國民党','国民党'),('国民黨','国民党'),('共産黨','共産党'),('共產黨','共産党'),('共產党','共産党'),('中國','中国'),('邊區','辺区'),('邊区','辺区'),('辺區','辺区')]:
            t=t.replace(a,b)
        for a,b in [('ベルトラン','ベルトラム'),('毛澤東','毛沢東'),('毛澤东','毛沢東'),('延安市','延安市'),('湘鄉','湘郷'),('湖南農民運動調査報告','湖南農民運動視察報告')]:
            t=t.replace(a,b)
    else:
        t=re.sub(r'(?<=[a-zA-Z])〔','〔',t)
        t=re.sub(r'〔(\d+)〕(?=[a-zA-Z])',r'〔\1〕 ',t)
        t=re.sub(r'(?i)\bYenan\b','Yan’an',t)
        t=re.sub(r'(?i)\bYan\'an\b','Yan’an',t)
        t=t.replace('Chungking','Chongqing').replace('Taierzhuang','Tai’erzhuang')
        if '赫尔利' in s:
            t=re.sub(r'(?:W\. )?Averell Harriman|Herbert L\. Herlley|Herr Ly|Herlley|Herrly|Herril|A\. H\. Herbert','Hurley',t)
            if '艾奇逊' not in s:t=t.replace('Acheson','Hurley')
        if '司徒雷登' in s and '史迪威' not in s:
            t=re.sub(r'(?:John )?Stilwell|Stowe L\. Teng|Situ Leiden|John A\. Smith \(Teng Ssu-ling\)|Mr\. A\. C\. A\. Smith|A\. B\. T\. \(Stewart\) Laidlaw|A\. C\. A\. T\.|Stowe Rend','John Leighton Stuart',t)
            t=t.replace('Stuart (〔4〕)','Stuart〔4〕')
        if '艾奇逊' in s:
            t=t.replace('The Eichensons','Acheson and his like').replace('the Eichensons','Acheson and his like').replace('Eichen','Acheson').replace('Eisenhower','Acheson')
        if '王若飞' in s:t=t.replace('Wang Rongji','Wang Ruofei')
        if anchor=='v1-13/114/0/en':t=t.replace('Mao Zedong said','Marx said')
        for a,b in [('Jin田','Jintian'),('is所谓','is the so-called '),('opposes所谓','opposes so-called '),('and片面ly (superficially)','and one-sidedly'),(',片面ly',', one-sidedly'),(';繁琐 rituals',' and elaborate rituals'),('of曲折 (wavy or tortuous)','of twists and turns in'),('without敷衍','without perfunctory gestures'),('Rearward留守 Office','Rear Command'),('guerrilla支队','guerrilla detachment'),('the矛head','the spearhead'),('patriotic patriots','patriots')]:
            t=t.replace(a,b)
        t=re.sub(r'\s*所谓的?\s*',' so-called ',t)
    return larger_numbers(s,t,anchor).strip()
def references(s,t):
    expected=marker(s);observed=marker(t)
    if expected==observed:return t
    # Detached references are put after the translated segment rather than guessed in prose.
    kept=[]
    def keep(m):
        k=m[1]
        if kept.count(k)<expected.count(k):
            kept.append(k);return m[0]
        return ''
    t=re.sub('〔([0-9]+)〕',keep,t)
    for n in expected:
        if kept.count(n)<expected.count(n):t+=f'〔{n}〕';kept.append(n)
    return t
def produce(final=False):
    raw=records()
    chunks=read_revisions('revisions.txt')
    blocks=read_revisions('passages.txt')
    chars=str.maketrans(load_rules())
    missing=[];flags=[];check=[];done=0;missed=0
    output={}
    for a in original():
        for lang in ['en','ja']:
            out=[]
            for i,b in enumerate(a['blocks']):
                whole=f"{a['id']}/{i}/{lang}"
                items=[]
                if whole in blocks:
                    items=[blocks[whole]]
                    if collections.Counter(marker(b['text']))!=collections.Counter(marker(items[0])):print('Review reference numbers:',whole)
                else:
                    for j,s in enumerate(parts(b['text'])):
                        k=key(a,i,j,lang)
                        if k in chunks:t=chunks[k]
                        elif k not in raw or raw[k]['src']!=s or not raw[k]['text'].strip():
                            missing.append(k);items=[];break
                        else:t=raw[k]['text']
                        t=revised(t,lang,chars,s,k)
                        if '〔11）' in s:
                            s=s.replace('〔11）','〔11〕')
                            t=t.replace('〔11）','〔11〕')
                        if a['id'] in ('v3-18','v3-25') and b['t']!='note':
                            for n in re.findall(r'\((2[1-9]|[34]\d)\)',s):
                                s=s.replace('('+n+')','〔'+n+'〕',1)
                                t=re.sub(r'[\(（\[]'+n+r'[\)）\]]','〔'+n+'〕',t,1)
                        if marker(s)!=marker(t):check.append((k,marker(s),marker(t)))
                        t=references(s,t)
                        problems=question(s,t,lang)
                        if problems and k not in chunks:
                            flags.append([k,','.join(problems),s,t])
                        items.append(t)
                if not items:missed+=1
                else:done+=1
                merged=(' ' if lang=='en' else '').join(items)
                if a['id']=='v2-05' and b['text'].startswith('答：') and merged:
                    if lang=='ja':merged='答　'+re.sub(r'^(?:回答|答え|答|毛答)[：:。　 ]*','',merged)
                    else:merged='Answer — '+re.sub(r'^(?:Answer|Reply|A)[：:. —-]+','',merged)
                out.append(merged)
            output.setdefault((lang,a['volume']),{})[a['id']]=out
    print('Paragraphs:',done,'of 10082, missing:',missed,'; flagged segments:',len(flags),'detached reference groups:',len(check))
    CACHE.mkdir(exist_ok=True)
    (CACHE/'flags.json').write_text(json.dumps(flags,ensure_ascii=False),encoding='utf-8')
    (CACHE/'ref-review.json').write_text(json.dumps(check,ensure_ascii=False),encoding='utf-8')
    if final and check:raise RuntimeError('Review reference order and placement: '+str(check[:8]))
    if final and missing:raise RuntimeError('Incomplete draft: '+str(missing[:10]))
    for (lang,v),data in output.items():write(f'{lang}{v}.json',data)
if __name__=='__main__':produce('--final' in sys.argv)
