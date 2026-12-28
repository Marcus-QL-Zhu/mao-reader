"""Reconcile the model review ledger with the previous woodcut edition."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / "review/collation"
BASE = "c101fae004ccd3a95130e53682bcd043fcf015b2"


def read(path):
    return path.exists() and json.loads(path.read_text(encoding="utf-8-sig")) or {}


def baseline(name):
    return json.loads(subprocess.check_output(["git", "show", BASE + ":folio/" + name + ".json"], cwd=ROOT))


def write(path, data):
    path.write_bytes((json.dumps(data, ensure_ascii=False, indent=2) + "\n").encode())


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def markers(s):
    return re.findall(r"〔([0-9]+)〕", s)


def check(apply=False, complete=False, built=False):
    revisions = baseline("revisions")
    titles = baseline("titles")
    texts = ROOT / "public/texts"
    index = {w["id"]: w["titles"] for w in read(texts / "index.json")}
    index.update(titles)
    counts = [0, 0, 0]
    languages = [0, 0]
    headings = [0, 0]
    output = ROOT / "folio/web/texts"
    for v in range(1, 5):
        zh, en, ja = (read(texts / f"{lang}{v}.json") for lang in ("zh", "en", "ja"))
        done = read(HERE / f"v{v}.done.json")
        patches = read(HERE / f"v{v}.json")
        if built:
            assert read(output / f"zh{v}.json") == zh, v
            rendered = [read(output / f"{lang}{v}.json") for lang in ("en", "ja")]
            assert all(table.keys() == zh.keys() for table in rendered)
        assert set(patches) | set(done) <= set(zh)
        reviewed = changed = whole = 0
        for work, blocks in zh.items():
            ns = done.get(work, [])
            assert len(ns) == len(set(ns)) and set(ns) <= set(range(1, len(blocks)+1)), work
            whole += len(ns) == len(blocks)
            reviewed += len(ns)
            for number, (a, b, why) in patches.get(work, {}).items():
                tag = work + "." + number
                assert isinstance(why, str) and why.strip() and (a or b), tag
                if number == "title":
                    original = index[work]
                    titles[work] = [original[0], a or original[1], b or original[2]]
                    for j in range(2):
                        headings[j] += titles[work][j+1] != original[j+1]
                    continue
                assert number == str(int(number)), tag
                assert int(number) in ns, tag
                i = int(number)-1
                source = blocks[i][1]
                prior = revisions.setdefault(work, {}).get(str(i), [source[:32], en[work][i], ja[work][i]])
                assert prior[0] in source
                pair = [a or prior[1], b or prior[2]]
                for j, (new, old) in enumerate(zip(pair, prior[1:])):
                    languages[j] += new != old
                    assert new.strip() and markers(new) == markers(old), (tag, markers(new), markers(old))
                assert pair != prior[1:], tag
                revisions[work][str(i)] = [prior[0], *pair]
                changed += pair != prior[1:]
            if work in revisions:
                revisions[work] = dict(sorted(revisions[work].items(), key=lambda x:int(x[0])))
            if built:
                for j, data in enumerate((en, ja)):
                    expected = data[work].copy()
                    for n, row in revisions.get(work, {}).items():
                        expected[int(n)] = row[j+1]
                    assert len(expected) == len(blocks) and rendered[j][work] == expected, (work, j)
        total = sum(map(len, zh.values()))
        print(f"v{v}  {reviewed}/{total} blocks   {whole}/{len(zh)} works   {changed} changes")
        counts = [x+y for x,y in zip(counts, (reviewed,whole,changed))]
    print("Reviewed, complete works, changed:", counts)
    print("Changed EN/JA blocks:", languages, "titles:", headings)
    if built:
        index.update(titles)
        assert index == {w["id"]: w["titles"] for w in read(output / "index.json")}
    if (complete or built) and not apply:
        for name, data in (("revisions", revisions), ("titles", titles)):
            assert data == read(ROOT / f"folio/{name}.json"), name
    if complete:
        assert counts[:2] == [5041,159], "Unreviewed blocks remain"
    if apply:
        stamp = ROOT / ".cache/collation-output.json"
        stamp.parent.mkdir(exist_ok=True)
        previous = read(stamp)
        outputs = {}
        for name, data in (("revisions",revisions), ("titles",titles)):
            path = ROOT / f"folio/{name}.json"
            outputs[path] = data
            if digest(path) == previous.get(name):
                continue
            current = read(path)
            base = baseline(name)
            assert set(base) <= set(current)
            for work, changes in current.items():
                if name == "titles":
                    assert changes in (data.get(work),base.get(work)),work
                else:
                    for n, row in changes.items():
                        assert row in (base.get(work,{}).get(n),data.get(work,{}).get(n)), (work,n)
        for path, data in outputs.items():
            write(path, data)
        write(stamp, {p.stem: digest(p) for p in outputs})


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--apply", action="store_true")
    p.add_argument("--complete", action="store_true")
    p.add_argument("--built", action="store_true", help="Check every rendered language table and title")
    args = p.parse_args()
    if args.apply and args.built:
        p.error("Rebuild between --apply and --built")
    check(args.apply, args.complete, args.built)
