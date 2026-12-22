"""Translation regressions. Flags for review are not certificates of accuracy."""
import re
import unicodedata

_DIGITS=str.maketrans('一二三四五六七八九〇○零Ｏ', '1234567890000')
def years(text):
    normal=unicodedata.normalize('NFKC',text).translate(_DIGITS)
    return set(re.findall(r'(?<![0-9])(?:1[6789][0-9]{2}|20[0-1][0-9])(?![0-9])',normal))

_NAMES=[
    ('马克思','Marx','マルクス'),('恩格斯','Engels','エンゲルス'),
    ('列宁','Lenin','レーニン'),('斯大林','Stalin','スターリン'),
    ('赫尔利','Hurley','ハーレー'),('马歇尔','Marshall','マーシャル'),
    ('艾奇逊','Acheson','アチソン'),('蒋介石','Chiang','蒋介石'),
    ('毛泽东','Mao','毛沢東'),('白求恩','Bethune','ベチューン|白求恩'),
    ('贝特兰','Bertram','ベルトラム'),('孙中山','Sun','孫文|孫中山'),
    ('鲁迅','Lu (?:Xun|Hsun)','魯迅'),('周恩来','Zhou|Chou','周恩来|周恩來'),
    ('包瑞德','Barrett','バレット'),('王若飞','Wang Ruofei','王若飛'),
    ('司徒雷登','Stuart','スチュアート|スチュワート|司徒雷登'),
    ('丘吉尔','Churchill','チャーチル'),('杜鲁门','Truman','トルーマン'),('罗斯福','Roosevelt','ルーズベルト|ルーズヴェルト'),
]
def screen(loc,s,t):
    missing=years(s)-years(t)
    if missing:yield 'year missing: '+','.join(sorted(missing))
    ja=loc.endswith('/ja')
    for cn,en,jp in _NAMES:
        if cn in s and not re.search(jp if ja else en,t,re.I): yield 'name: '+cn
    if loc.startswith('v2-25/') and re.search('Whitehead|ホワイトヘッド',t,re.I):yield 'Bethune'
    if 'マーシャル主義' in t and '马克思' in s:yield 'Marx'
    if '费银二万万两' in s and not re.search('200 million taels|二億両|2億両',t):yield 'Shimonoseki indemnity'
    if '一百万万日元' in s and not re.search('ten billion yen|百億円',t):yield 'yen estimate'
    if '一百万万至二百万万美元' in s and not re.search('20 billion|二百億ドル',t):yield 'dollar estimate'
    if '四万万人' in s and not re.search('four hundred million|四億人',t):yield 'population in hundreds of millions'
    if '万万' in s and re.search(r'[一二三四五六七八九十]万万|億万[人円両]|million million',t):yield 'large numeral'
