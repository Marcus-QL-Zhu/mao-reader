"""Build the site archive, or compare each archived file with the site on disk."""
from pathlib import Path
import sys
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parent / 'web'
target = root.parents[1] / '落笔之前·木刻版-web.zip'
extensions = {'.woff2', '.json', '.txt', '.svg', '.html', '.js', '.css', '.webp'}
files = {f.relative_to(root).as_posix(): f for f in sorted(root.rglob('*'))
         if f.is_file() and f.suffix in extensions}

if '--check' not in sys.argv:
    with ZipFile(target, 'w', ZIP_DEFLATED, compresslevel=7) as archive:
        for name, source in files.items():
            archive.write(source, name)
with ZipFile(target) as archive:
    names = archive.namelist()
    if 'index.html' not in names or sorted(names) != sorted(files):
        raise ValueError('Archive has a different file list from the site')
    for name, source in files.items():
        if archive.read(name) != source.read_bytes():
            raise ValueError(f'Stale archive entry: {name}')
print('Static web:', target.name, len(files), 'files verified,', target.stat().st_size, 'bytes')
