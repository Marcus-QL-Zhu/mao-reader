"""Build the two small Noto supplements from the project's cached OFL fonts.
The published base subsets and the supplied Chinese text stay unchanged.
"""
from pathlib import Path
import json
import sys
import re
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

folder = Path(__file__).resolve().parent
root = folder.parent
base = root / 'public' / 'fonts'
dest = folder / 'supplement'
old_code, standard = 0xE821, 0x360E  # 《黔之驴》 in v3-09 §9
read = lambda p: p.read_text(encoding='utf8')


def glyphs(path):
    with TTFont(path) as font:
        return set(font.getBestCmap())


def points(text):
    return {ord(c) for c in text if ord(c) >= 32}


def editorial_text():
    body = {'SC': set(), 'JP': set()}
    for tag, lc in [('SC','zh'),('JP','ja'),('SC','en')]:
        for v in range(1, 5):
            article = json.loads(read(folder / 'web' / 'texts' / f'{lc}{v}.json'))
            for rows in article.values():
                for block in rows:
                    body[tag].update(points(block[1] if lc == 'zh' else block))
    ui = points(read(root / 'public' / 'texts' / 'index.json'))
    # Only follow modules imported by this edition. The older UI contains its own pictograms.
    pending = [folder / 'main.tsx']
    seen = set()
    while pending:
        path = pending.pop()
        if path in seen:
            continue
        seen.add(path)
        content = read(path)
        ui.update(points(content))
        for spec in re.findall(r"""(?:from\s*|import\s*)['"](\.[^'"]+)['"]""",content):
            requested = (path.parent / spec).resolve()
            for suffix in ['', '.ts', '.tsx']:
                dependency = Path(str(requested) + suffix)
                if dependency.is_file():
                    pending.append(dependency)
                    break
    return body, ui


def generate(before, body, ui):
    dest.mkdir(exist_ok=True)
    extra = (body['SC'] | body['JP'] | ui) - before['SC'] - before['JP']
    for tag in ('SC','JP'):
        font = TTFont(root / '.cache' / (tag + '.ttf'), recalcTimestamp=False)
        pool = set(font.getBestCmap())
        target = ((body[tag] - before[tag]) | extra) & pool
        if tag == 'SC':
            target.add(standard)
        tool = subset.Subsetter()
        tool.populate(unicodes=target)
        tool.subset(font)
        instantiateVariableFont(font, {'wght':(400,500,900)}, inplace=True)
        if tag == 'SC':
            # The same shape is used for the old private encoding and standard Unicode.
            for part in font['cmap'].tables:
                if part.isUnicode() and standard in part.cmap:
                    part.cmap[old_code] = part.cmap[standard]
        font.flavor = 'woff2'
        font.save(dest / (tag + 'Extra.woff2'))


def check(before, body, ui):
    coverage = {}
    for tag in ['SC','JP']:
        path = dest / (tag + 'Extra.woff2')
        coverage[tag] = before[tag] | glyphs(path)
        if tag == 'SC':
            with TTFont(path) as font:
                code = font.getBestCmap()
                assert code[old_code] == code[standard]
        print(tag, len(before[tag]), 'base characters +', len(coverage[tag]-before[tag]), 'supplementary code points')
    missing = (body['SC'] | body['JP'] | ui) - coverage['SC'] - coverage['JP']
    if missing:
        raise ValueError('Glyphs absent from both families: '+''.join(map(chr, sorted(missing))))
    if re.search('[\uac00-\ud7af]', ''.join(map(chr,body['JP']))):
        raise ValueError('Check Korean characters in the Japanese draft')
    print('All text and interface code points accounted for')


if __name__ == '__main__':
    original = {tag: glyphs(base / (tag + '.woff2')) for tag in ('SC','JP')}
    texts, interface = editorial_text()
    if '--check' not in sys.argv:
        generate(original, texts, interface)
    check(original, texts, interface)
