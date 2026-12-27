"""Archive and validate the reading routes of one offline build.

With --refresh, aggregate the isolated Edge logs in .cache/woodcut/reading.
Use --with-webkit to include the independent WebKit run. Every layout and
engine must use the same edition.
Without it, check the archived evidence alongside the matching edition. No network.
"""
from collections import Counter
from hashlib import sha256
from pathlib import Path
import argparse
import json
import struct


ROOT = Path(__file__).resolve().parents[1]
READER = ROOT / '落笔之前·木刻版.html'
FOLDER = ROOT / 'review/reading'
CACHE = ROOT / '.cache/woodcut'
RELEASE = CACHE / 'reading/release'
SNAPS = ('zh-v4-09-start.png', 'en-v4-20-start.png', 'ja-v3-19-start.png')
LANGS = ('zh', 'en', 'ja')
SIZES = ('320x568', '390x844', '568x320', '1366x768')
LARGE = '320x568-night-dual-32'
WEBKIT = '390x844-webkit'
FULL_MAP = {*SIZES[:2], WEBKIT}
WK_IMAGES = ('zh-v3-19-return.png', 'en-v4-25-author.png', 'ja-v4-12-start.png')
LABELS = (320, 360, 390, 430, 568)
SWITCH_SIZES = ((320, 568), (390, 844), (844, 390), (568, 320), (641, 960), (846, 980))


def read(path):
    return json.loads(path.read_text('utf-8-sig'))


def digest(path):
    return sha256(path.read_bytes()).hexdigest()


def identity():
    # Git line endings in source records do not change the edition.
    def text_hash(name):
        return sha256((FOLDER/name).read_text('utf8').encode()).hexdigest()
    return {'reader': digest(READER), 'review': text_hash('index.html'),
            'passages': text_hash('linked.json'), 'findings': text_hash('findings.json'),
            'changes': text_hash('changes.json'), 'editorial': text_hash('editorial.json')}


def images(webkit):
    paths = {n: RELEASE/'390x844'/n for n in SNAPS}
    if webkit:
        paths.update({'webkit-'+n: CACHE/'reading/webkit/390x844'/n for n in WK_IMAGES})
    return paths


def consolidate(webkit=False):
    edition = identity()
    records = read(FOLDER/'findings.json')
    versions, tested, links = set(), {}, {}
    wk_versions = set()
    for size in (*SIZES, LARGE, *([WEBKIT] if webkit else [])):
        viewport = {LARGE: SIZES[0], WEBKIT: SIZES[1]}.get(size, size)
        folder = {LARGE: CACHE/'reading/large', WEBKIT: CACHE/'reading/webkit'}.get(size, RELEASE)
        width, height = map(int, viewport.split('x'))
        tested[size] = {}
        for lang in LANGS:
            raw = read(folder/viewport/(lang+'.json'))
            settings = dict(size=32, paper='night', dual=True, lang=lang) if size == LARGE else None
            assert raw.get('settings') == settings, (lang, size, 'settings')
            assert raw['html'] == edition['reader'], (lang, size, 'stale build')
            assert raw['locale'] == lang and raw['viewport'] == [width, height]
            assert raw['mobile'] == (width < 1000)
            assert not raw['errors'], raw['errors'][:2]
            assert raw.get('engine','edge') == ('webkit' if size == WEBKIT else 'edge')
            (wk_versions if size == WEBKIT else versions).add(raw['browser'])
            rows = raw['rows']
            assert [r['id'] for r in rows] == list(records)
            for i, row in enumerate(rows):
                article, kind = row['id'], row['kind']
                label = size, lang, article
                assert records[article]['type'] == kind and row['ok'] and row['source'], label
                expect_map = article != 'v1-02' and (size in FULL_MAP or i % 10 == 0)
                assert bool(row.get('map')) == expect_map, label
                expected_scroll = size == '1366x768' and article in ('v2-23', 'v4-62')
                assert bool(row.get('scrollBesideMap')) == expected_scroll, label
                if kind == 'scene':
                    continue
                assert row['text'] and row['refocus'] and row['links'], label
                assert bool(row['actions']) == (kind != 'print'), label
                if size == SIZES[0]:
                    assert links.setdefault(article, row['links']) == row['links'], label
                else:
                    # Other sizes follow one source from the same set.
                    anchor = links[article][-1 if kind == 'sketch' else 0]
                    assert row['links'] == [anchor], label
            shifts = [v for row in rows for v in row.get('returns', [])]
            tested[size][lang] = {
                'works': len(rows), 'actions': sum(len(r['actions']) for r in rows),
                'scene_context_notes': [r['id'] for r in rows if r.get('contextFromScene')],
                'editor_notes': sum(bool(r.get('editorNote')) for r in rows),
                'note_jumps': [r['id'] for r in rows if r.get('noteJump')],
                'input_events': sum(r['taps'] for r in rows),
                'maps': sum(bool(r.get('map')) for r in rows),
                'scrolls_beside_map': [r['id'] for r in rows if r.get('scrollBesideMap')],
                'links': sum(len(r.get('links', [])) for r in rows),
                'checked_positions': len(shifts), 'max_delta_css_px': max(shifts),
                'errors': len(raw['errors'])
            }
    for width in LABELS:
        raw = read(CACHE/'words'/f'{width}.json')
        assert raw['html'] == edition['reader'] and raw['width'] == width
        assert raw['count'] == len(records) and not raw['errors'] and not raw['findings']
        versions.add(raw['edge'])
    review = read(CACHE/'review/review.json')
    assert review['html'] == digest(FOLDER/'index.html') and not review['errors']
    versions.add(review['edge'])
    languages = {}
    for engine in (['edge', 'webkit'] if webkit else ['edge']):
        raw = read(CACHE/'reading'/f'language-{engine}.json')
        assert raw['html'] == edition['reader'] and raw['engine'] == engine
        assert raw['browser'] in (wk_versions if engine == 'webkit' else versions)
        languages[engine] = raw['runs']
    captures = {name: digest(path) for name, path in images(webkit).items()}
    return {'sha256': edition, 'edge_versions': sorted(versions), 'webkit_versions': sorted(wk_versions),
            'runs': tested, 'language_switches': languages, 'english_label_widths': list(LABELS), 'review': review['runs'],
            'images': captures, 'targets_by_work_one_based': links}


def verify(data, source):
    assert data['sha256'] == identity(), 'These records belong to another edition'
    assert data['edge_versions'] and data['english_label_widths'] == list(LABELS)
    records = read(FOLDER/'findings.json')
    assert Counter(v['type'] for v in records.values()) == Counter(
        print=48, study=92, sketch=4, scene=15)
    assert Counter(v['mode'] for v in records.values()) == Counter(
        {'读': 48, '改': 35, '留': 57, '图': 4, '幕': 15})
    assert all(set(r['review']) == set(LANGS) for r in records.values())
    assert len(read(FOLDER/'linked.json')) == 904
    assert len(data['review']) == 3
    assert {r['width'] for r in data['review']} == {320, 390, 1280}
    assert all(r['records'] == 477 and r['deep_links'] == 4 and r['localized_decisions'] == 477
               and r['round_trips'] == 6 and r['locales'] == list(LANGS) for r in data['review'])
    webkit = bool(data.get('webkit_versions'))
    assert set(data['language_switches']) == ({'edge', 'webkit'} if webkit else {'edge'})
    expected = [[w, h, on_map, lang] for w, h in SWITCH_SIZES
                for on_map in (False, True) for lang in ('en', 'ja', 'zh')]
    for engine, runs in data['language_switches'].items():
        assert [row[:4] for row in runs] == expected, engine
        assert all(0 <= row[4] <= 1 for row in runs), engine
    paths = images(webkit)
    assert set(data['images']) == set(paths)
    for name, checksum in data['images'].items():
        path = source/name if source else paths[name]
        assert digest(path) == checksum
        assert struct.unpack('>II', path.read_bytes()[16:24]) == (390, 844)
    links = data['targets_by_work_one_based']
    assert set(links) == {w for w, r in records.items() if r['type'] != 'scene'}
    totals = Counter()
    for w, refs in links.items():
        item = records[w]
        assert [w, item['focus']] in refs, w
        for dest, num in refs:
            assert dest in records and isinstance(num, int) and num > 0
            totals[item['type'], w == dest] += 1
    assert totals == {('print', True): 161, ('print', False): 24,
                      ('study', True): 325, ('study', False): 32,
                      ('sketch', True): 14, ('sketch', False): 4}
    required = {*SIZES, LARGE}
    if webkit:
        required.add(WEBKIT)
    assert set(data['runs']) == required
    for size, runs in data['runs'].items():
        assert set(runs) == set(LANGS)
        for lang, stats in runs.items():
            label = size, lang
            assert stats['works'] == 159 and not stats['errors'], label
            assert stats['scene_context_notes'] == ['v4-06', 'v4-58'], label
            assert stats['editor_notes'] == 123, label
            assert stats['note_jumps'] == ['v2-07', 'v4-25', 'v4-58'], label
            assert stats['maps'] == (158 if size in FULL_MAP else 16), label
            assert stats['scrolls_beside_map'] == (['v2-23', 'v4-62'] if size == SIZES[-1] else []), label
            assert stats['links'] == (560 if size == SIZES[0] else 144), label
            assert stats['checked_positions'] == stats['links'] + stats['maps'] + 144, label
            assert 0 <= stats['max_delta_css_px'] <= 5, label


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--refresh', action='store_true')
    parser.add_argument('--with-webkit', action='store_true')
    args = parser.parse_args()
    dest = FOLDER/'verification.json'
    if args.refresh:
        info = consolidate(args.with_webkit)
        verify(info, None)
        for name, path in images(args.with_webkit).items():
            (FOLDER/name).write_bytes(path.read_bytes())
        dest.write_text(json.dumps(info, ensure_ascii=False, indent=1)+'\n', 'utf-8', newline='\n')
    data = read(dest)
    verify(data, FOLDER)
    if args.with_webkit:
        assert data['webkit_versions'], 'No WebKit run recorded'
    all_runs = [run for group in data['runs'].values() for run in group.values()]
    print('Verified', sum(map(len, data['language_switches'].values())), 'language switches,',
          sum(run['works'] for run in all_runs), 'routes,',
          sum(run['links'] for run in all_runs), 'source returns,',
          sum(run['maps'] for run in all_runs), 'map returns,',
          sum(len(run['scrolls_beside_map']) for run in all_runs), 'scrolls beside map,',
          max(run['max_delta_css_px'] for run in all_runs), 'px largest offset')
