"""Source-checked readings of 万万 (10^8) in the historical texts."""
import re
_EN={
    'v1-12/24/0':('twenty million people','two hundred million people'),
    'v1-13/48/0':('among the millions of','among the hundreds of millions of'),
    'v2-09/1/1':('forty million people','four hundred million people'),
    'v2-09/12/1':('ten to twenty million','one hundred to two hundred million'),
    'v2-09/69/0':('one hundred million yen','ten billion yen'),
    'v2-09/86/0':('sixty million','six hundred million'),
    'v2-09/86/3':('fifty million','five hundred million'),
    'v2-09/99/0':('tens of millions','hundreds of millions'),
    'v2-10/15/0':('several tens of millions','hundreds of millions'),
    'v2-10/38/0':('tens of millions','hundreds of millions'),
    'v2-14/4/1':('several tens of millions','hundreds of millions'),
    'v2-31/0/1':('amassing one million yuan','amassing one hundred million yuan'),
    'v3-25/107/1':('tens of millions','hundreds of millions'),
    'v3-25/62/0':('seven to ten million mu of grain','seventy to one hundred million market piculs of grain'),
    'v4-24/1/2':('ten million million people','one billion people'),
    'v4-24/11/0':('10 million and 20 million U.S. dollars','10 billion and 20 billion U.S. dollars'),
    'v4-24/15/3':('the tens of millions of oppressed people','more than a billion oppressed people'),
    'v4-24/3/2':('over thirty million','over three hundred million'),
    'v4-24/9/1':('over ten million people','over a hundred million people'),
}
def larger_numbers(s,t,anchor):
    if '万万' not in s:return t
    k,l=anchor.rsplit('/',1)
    if l=='en':
        if '费银二万万两' in s:t=t.replace('20 million taels','200 million taels')
        if k in _EN:t=t.replace(*_EN[k])
        if k=='v4-24/3/2':t=t.replace('slightly over ten million people','slightly over a hundred million people')
    if l=='ja':
        if '费银二万万两' in s:t=t.replace('銀2000万両','銀二億両')
        if k=='v2-09/69/0':t=t.replace('一億万円','百億円')
        if k=='v4-24/11/0':t=t.replace('百万万ドルから二百万万ドル','百億ドルから二百億ドル')
        if k=='v4-42/3/0':t=t.replace('一億万人','一億人')
        if '几万万' in s:
            t=t.replace('幾万万','数億').replace('数万万','数億')
            if k in ('v2-09/99/0','v2-10/38/0','v2-14/4/1','v3-25/85/1','v3-29/0/2'):
                t=t.replace('数千万人','数億人')
        t=re.sub(r'([一二三四五六七八九十])万万',r'\1億',t)
    return t
