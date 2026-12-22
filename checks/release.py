"""Run browser suites against one pair of immutable deliverables and record the outcome."""
from pathlib import Path
from hashlib import sha256
import subprocess
import sys
import json
import time

ROOT=Path(__file__).resolve().parents[1]
def identity():
    return {name:sha256((ROOT/name).read_bytes()).hexdigest() for name in ('落笔之前.html','before-the-ink-web.zip')}
if __name__=='__main__':
    signatures=identity()
    cases=['hosted','sequence','interaction','margins','atlas_reader','trial','editorial','audio','layout']
    selection=sys.argv[1:] or cases
    assert set(selection)<=set(cases)
    failures=[]
    evidence=ROOT/'review'/'release'
    evidence.mkdir(exist_ok=True,parents=True)
    for name in selection:
        assert identity()==signatures,'Deliverable changed before '+name
        print('Checking',name,flush=True)
        start=time.monotonic()
        proc=subprocess.run([sys.executable,'-X','utf8',str(ROOT/'checks'/f'{name}.py')],cwd=ROOT,
                            encoding='utf8',stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
        print(proc.stdout[-1100:],flush=True)
        if proc.returncode:
            failures.append(name)
            continue
        assert identity()==signatures,'Deliverable changed during '+name
        report={'suite':name,'exit':proc.returncode,'seconds':round(time.monotonic()-start,2),'artifacts':signatures,'output':proc.stdout.strip().splitlines()}
        (evidence/(name+'.json')).write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
    if failures:
        raise SystemExit('Failed checks: '+', '.join(failures))
    print('Pass:',', '.join(selection),flush=True)
