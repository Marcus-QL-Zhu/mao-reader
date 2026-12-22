"""Regression tests against the supplied Chinese text. These are not an accuracy certificate."""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from scripts.proof import screen

# Stable terms known to cross the map, the reading pane and the introductions.
terms = [
    ('新四军', r'New (?:Fourth|4th) Arm(?:y|ies)', r'新(?:四|第四|編第四)軍'),
    ('皖南', r'southern Anhui|Anhui.s south|south of Anhui|south Anhui', r'皖南|安徽.*南'),
    ('冈村宁次', 'Okamura Yasuji', '岡村寧次'),
    ('四平(?:街|市|、|地|战|。|，)', 'Siping|Ssu-ping', '四平'),
    ('东北野战军', 'North.?east Field Army', '東北野戦軍'),
    ('华东野战军', 'East China Field Army', '華東野戦軍'),
    ('济南', 'Jinan|Tsinan', '済南|濟南'),
    ('福建', 'Fujian|Fukien', '福建'),
    ('顾祝同', 'Gu Zhutong', '顧祝同'),
    ('李先念', 'Li Xiannian', '李先念'),
    ('四亿七千五百万', r'475 million|four hundred (?:and )?seventy.five million', '四億七千五百万|4億7500万'),
    ('巴西会议', 'Baxi Conference', '巴西会議'),
    ('张闻天', 'Zhang Wentian', '張聞天'),
]

# Anchor each check to the passage, including the original units. Avoid converting
# rhetorical examples and period estimates into statements of historical fact.
samples = [
    ('v1-08', 1, '七斤.*十二两', 'seven jin.*twelve liang', '七斤.*十二両'),
    ('v2-09', 169, '津浦铁路和台潍', 'Tianjin–Pukou Railway.*Tai’erzhuang–Wei County', '津浦鉄道.*台児荘.*濰県.*台児荘で敗れた日本軍'),
    # The supplied Chinese edition prints 遵议 here. Its parallel passages and the translations use 遵义.
    ('v2-10', 29, '遵[议义]会议.*巴西会议.*延安会议', 'Zunyi Conference.*Baxi Conference.*Yan.an Conference', '遵義会議.*巴西会議.*延安会議'),
    ('v2-35', 13, '新四军.*新四军', 'New Fourth Army.*New Fourth Army', '新四軍'),
    ('v2-38', 1, '新编第四军.*叶挺', 'New Fourth Army.*Ye Ting', '新編第四軍.*葉挺'),
    ('v2-38', 2, '发言人.*新华社', 'spokesman.*Xinhua', '報道官.*新華社'),
    ('v4-07', 2, '皖北.*皖北', 'northern Anhui.*northern Anhui', '皖北.*皖北'),
    ('v4-21', 0, '九十七个半旅.*七十八万.*三十四万.*一百十二万', '97½ brigades.*780,000.*340,000.*1,120,000', '九十七個旅団半.*七十八万.*三十四万.*百十二万'),
    ('v4-21', 5, '一百五十万.*一百二十万.*一百万.*三百七十万', '1,500,000.*1,200,000.*1,000,000.*3,700,000', '150万.*120万.*100万.*370万'),
    ('v4-21', 12, '华东野战军.*华东野战军.*东北野战军', 'East China Field Army.*Northeast Field Army', '華東野戦軍.*華東野戦軍.*東北野戦軍'),
    ('v4-34', 2, '五千万', '50 million', '五千万'),
    ('v4-34', 3, '一百三十二万二千.*一百一十六万八千', '1,322,000.*1,168,000', '百三十二万二千.*116万8000'),
    ('v4-34', 4, '一百零一万.*四百三十万五千', r'1,010,000.*4\.305 million', '一百零一万.*四百三十万五千'),
    ('v4-40', 1, '五年左右.*一九四六年七月', 'five years.*July 1946', '五年.*一九四六年七月'),
    ('v4-40', 8, '一百零三万', r'1\.03 million', '百三万'),
    ('v4-42', 2, '步枪近九十万.*二千零九', '900,000 rifles.*2,009', '小銃90万.*2009'),
    ('v4-42', 4, '五万人.*一万人', '50,000 members.*10,000', '五万.*一万'),
    ('v4-42', 10, '三百零九万.*二百四十四万.*三百六十五万', '3,090,000.*2,440,000.*3,650,000', '三百零九万.*二百四十四万.*三百六十五万'),
    ('v4-42', 11, '一百九十八万.*一百七十四万二千.*二十三万八千', '1,980,000.*1,742,000.*238,000', '百九十八万.*百七十四万二千.*二十三万八千'),
    ('v4-43', 13, '五十五万五千多', '555,000', '55万5000'),
    ('v4-49', 7, '三百多万.*六百多万.*三千多万.*六千多万', 'three million.*six million.*thirty million.*sixty million', '三百余万.*六百余万.*三千余万.*六千余万'),
    ('v4-58', 4, '五万三千.*二百一十万.*二百一十万', '53,000.*2,100,000.*2,100,000', '五万三千.*二百一十万.*二百一十万'),
    ('v4-69', 3, '四千一百九十万', r'41\.9 million', '四千一百九十万'),
    ('v4-69', 6, '四十五亿余.*五十九亿一千四百余万', r'over 4\.5 billion.*over 5\.914 billion', '四十五億余.*五十九億一千四百余万'),
]


def read(lang, v):
    return json.loads((ROOT / 'folio/web/texts' / f'{lang}{v}.json').read_text(encoding='utf-8'))


def check():
    problems, corpus = [], {}
    checked = 0
    for v in range(1, 5):
        zh, en, ja = [read(lang, v) for lang in ('zh', 'en', 'ja')]
        for name, blocks in zh.items():
            for i, (_, original) in enumerate(blocks):
                english, japanese = en[name][i], ja[name][i]
                corpus[name, i] = (original, english, japanese)
                key = f'{name}/{i}'
                for lang, text in [('en', english), ('ja', japanese)]:
                    loc = f'{key}/{lang}'
                    problems.extend((loc, m) for m in screen(loc, original, text))
                    if re.search('No translation available|as an AI|unable to translate|中中原', text, re.I):
                        problems.append((loc, 'placeholder or broken text'))
                if re.search('福岡|ブラジア会議|安南事変|延寧会議', japanese):
                    problems.append((key, 'misidentified place'))
                # The text about stereotyped Party writing intentionally discusses ABCD.
                if re.search('[가-힣]', japanese):
                    problems.append((key, 'unexpected Hangul in the Japanese draft'))
                fragments = re.findall('[A-Za-z]{4,}', japanese)
                if fragments and not (name == 'v3-07' and i == 13 and fragments == ['ABCD', 'abcd']):
                    problems.append((key, f'check Latin words in Japanese: {fragments}'))
                if '冈村宁次' in original and re.search('Okamura (?:Nagata|Minoru|Nishijima|Nagao)|Gangmura Ayu|Anami Korechika',english):
                    problems.append((key, 'inconsistent personal name'))
                for cn, a, b in terms:
                    if not re.search(cn, original):
                        continue
                    checked += 1
                    if not re.search(a, english, re.I) or not re.search(b, japanese, re.S):
                        problems.append((key, cn))
    for name, i, *patterns in samples:
        for lang, text, pattern in zip(('zh', 'en', 'ja'), corpus[name, i], patterns):
            if not re.search(pattern, text, re.I | re.S):
                problems.append((f'{name}/{i}/{lang}', pattern))
    if problems:
        for key, description in problems[:40]:
            print(key, description)
        raise SystemExit(f'{len(problems)} passages or patterns need review')
    print(f'Translations: {len(corpus)} pairs, {checked} term matches, {len(samples)} specific passages checked')


if __name__ == '__main__':
    check()
