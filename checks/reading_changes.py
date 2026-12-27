"""Compare the published woodcut text with the actual cover commit.

Only the short introductions and the one-based numbers of revised passages
are stored in the editorial register. Never import or run code from a past tree.
"""
from pathlib import Path
import argparse
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
BASE = '60980b5925fea7b238cd1f78663756ce41d9a3b7'
HERE = ROOT/'review'/'reading'
LANGS = ('zh', 'en', 'ja')


def read(path):
    return json.loads((ROOT/path).read_text(encoding='utf-8-sig'))


def base(path):
    return subprocess.check_output(['git', 'show', BASE+':'+path], cwd=ROOT).decode('utf-8-sig')


def compare():
    # One JSON record per line at 60980b5. The original build applies its
    # revisions on top of the public tables, without a separate title table.
    lead = {row[1]: json.loads(row[2])['lead'].split('|') for row in re.finditer(
        r'^ "(v[1-4]-\d\d)":({.*}),?$', base('folio/annotations.ts'), re.M)}
    edits = json.loads(base('folio/revisions.json'))
    index = {w['id']: w['titles'] for w in json.loads(base('public/texts/index.json'))}
    published = {w['id']: w['titles'] for w in read('folio/web/texts/index.json')}
    assert len(index) == 159 and index.keys() == lead.keys() == published.keys()
    current = {key: {} for key in LANGS}
    original = {key: {} for key in LANGS}
    for vol in range(1, 5):
        for lang in LANGS:
            name = f'texts/{lang}{vol}.json'
            original[lang].update(json.loads(base('public/'+name)))
            current[lang].update(read('folio/web/'+name))
    assert original['zh'] == current['zh']
    for key, changes in edits.items():
        for i, (guard, en, ja) in changes.items():
            n = int(i)
            assert guard in original['zh'][key][n][1]
            original['en'][key][n] = en
            original['ja'][key][n] = ja
    reviewed = set(read(HERE/'linked.json'))
    rows, revised = {}, set()
    for key, titles in index.items():
        assert titles[0] == published[key][0]
        assert len(lead[key]) == 3 and all(t.strip() for t in lead[key])
        row = dict(lead=lead[key], titles=[])
        for k, lang in enumerate(LANGS[1:], 1):
            if titles[k] != published[key][k]:
                row['titles'].append(lang)
            a, b = original[lang][key], current[lang][key]
            assert len(a) == len(b) == len(original['zh'][key])
            row[lang] = [n for n, (old, new) in enumerate(zip(a,b), 1) if old != new]
            revised.update(key+':'+str(n) for n in row[lang])
        rows[key] = row

    works = len({k.split(':')[0] for k in revised})
    changed = [sum(len(row[lang]) for row in rows.values()) for lang in LANGS[1:]]
    titles = [sum(lang in row['titles'] for row in rows.values()) for lang in LANGS[1:]]
    summary = dict(works=works, passages=len(revised), reviewed=len(reviewed),
                   in_review=len(reviewed & revised), outside=len(revised - reviewed),
                   en=changed[0], ja=changed[1], en_titles=titles[0], ja_titles=titles[1])
    note = (ROOT/'review'/'translation.md').read_text(encoding='utf8')
    for words in [f"{summary['reviewed']} 段中有 {summary['in_review']} 段改了译文",
                  f"又改了 {summary['outside']} 段", f"{works} 篇的 {len(revised)} 段",
                  f"英文 {changed[0]} 段，日文 {changed[1]} 段",
                  f"英文篇名 {titles[0]} 处、日文篇名 {titles[1]} 处"]:
        assert words in note, 'Check the totals in review/translation.md for '+words
    print(BASE[:7], len(rows), 'works', summary)
    return dict(base=BASE, summary=summary, works=rows)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--refresh', action='store_true')
    args = parser.parse_args()
    saved = HERE/'changes.json'
    result = compare()
    if args.refresh:
        saved.write_text(json.dumps(result, indent=1, ensure_ascii=False)+'\n',
                         encoding='utf8', newline='\n')
    else:
        assert read(saved) == result, 'Compare with the cover edition and refresh the register'
