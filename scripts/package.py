"""Build a static-only archive. Verify its paths and compare its contents with dist."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED, ZipInfo
import hashlib, json, re, sys
if hasattr(sys.stdout,'reconfigure'):sys.stdout.reconfigure(encoding='utf-8')

ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/'dist'
TARGET=ROOT/'before-the-ink-web.zip'
def package():
    files={p.relative_to(DIST).as_posix():p for p in DIST.rglob('*') if p.is_file()}
    assert {'index.html','THIRD-PARTY.txt','seal.svg','texts/index.json','fonts/SC.woff2','fonts/JP.woff2'}<=files.keys()
    assert len([i for i in files if i.startswith('texts/')])==13
    expected={f'art/{p.name}' for p in (ROOT/'public'/'art').glob('*.webp')}
    originals={s for s in expected if not s.endswith('-sm.webp')}
    assert len(originals)==21 and expected==originals|{s[:-5]+'-sm.webp' for s in originals}
    assert {i for i in files if i.startswith('art/')}==expected
    assert any(i.startswith('assets/walk-') and i.endswith('.js') for i in files)
    assert not any(i.startswith('atlas/') or i.endswith('.bin') for i in files)
    assert len([i for i in files if i.startswith('assets/')])>=2
    assert all(re.fullmatch(r'index\.html|THIRD-PARTY\.txt|seal\.svg|fonts/(?:OFL-(?:SC|JP)\.txt|(?:SC|JP)\.woff2)|(?:art|texts|assets)/[-a-zA-Z0-9_]+\.(?:js|css|webp|json)',i) for i in files),list(files)
    for key,p in files.items():
        assert p.resolve().is_relative_to(DIST.resolve())
        if key.startswith(('texts/','art/','fonts/')):
            assert p.read_bytes()==(ROOT/'public'/key).read_bytes(),key
    staged=TARGET.with_suffix('.pending.zip')
    with ZipFile(staged,'w') as f:
        for k,p in sorted(files.items()):
            info=ZipInfo(k,date_time=(2026,1,1,0,0,0))
            info.create_system=3
            info.external_attr=0o100644<<16
            info.compress_type=ZIP_STORED if p.suffix in ('.webp','.woff2') else ZIP_DEFLATED
            f.writestr(info,p.read_bytes(),compresslevel=8)
    with ZipFile(staged) as f:
        assert not f.testzip()
        assert set(f.namelist())==set(files)
        for name in f.namelist():assert f.read(name)==files[name].read_bytes()
    staged.replace(TARGET)
    print(TARGET.name,'verified',len(files),'files')
    for p in [ROOT/'落笔之前.html',TARGET]:
        print(p.name,f'{p.stat().st_size/1048576:.1f} MiB',hashlib.sha256(p.read_bytes()).hexdigest())

if __name__=='__main__':package()
