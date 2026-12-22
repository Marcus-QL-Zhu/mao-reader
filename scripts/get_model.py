"""Fetch a pinned GGUF in resuming ranges, validate before offline use."""
from concurrent.futures import ThreadPoolExecutor
import sys, time, hashlib, pathlib, requests, os
FILE='Qwen3-4B-Instruct-2507-Q5_K_M.gguf'
URL='https://huggingface.co/unsloth/Qwen3-4B-Instruct-2507-GGUF/resolve/a06e946bb6b655725eafa393f4a9745d460374c9/'+FILE
HASH='5bde5e9d883622acb02bf77fe7dcbc56a8b9a9ad4be78a72ca23a532658b4ecb'
N=2889514080
SIZE=16*1024**2
d=pathlib.Path('.cache')
d.mkdir(exist_ok=True)
dest=d/FILE
def chunk(i):
    lo=i*SIZE
    hi=min(lo+SIZE,N)-1
    piece=d/(FILE+'.%04d'%i)
    if piece.exists() and piece.stat().st_size==hi-lo+1: return piece
    for t in range(6):
        try:
            r=requests.get(URL,headers={'Range':f'bytes={lo}-{hi}'},timeout=(16,45),stream=True)
            if r.status_code!=206 or r.headers.get('Content-Range','')!=f'bytes {lo}-{hi}/{N}':
                raise RuntimeError((r.status_code, r.headers.get('Content-Range',''),r.url.split('/')[2]))
            data=r.content
            if len(data)!=hi-lo+1: raise ValueError(len(data))
            piece.write_bytes(data)
            if i%10==0: print(i,'of', (N+SIZE-1)//SIZE,flush=True)
            return piece
        except Exception as e:
            print(i, type(e).__name__,str(e).split('?')[0][:160],flush=True)
            time.sleep(1+2*t)
    raise RuntimeError(i)
if not dest.exists():
    with ThreadPoolExecutor(7) as ex:
        parts=list(ex.map(chunk,range((N+SIZE-1)//SIZE)))
    with dest.with_suffix('.part').open('wb') as w:
        for piece in parts: w.write(piece.read_bytes())
    with dest.with_suffix('.part').open('rb') as h:
        if hashlib.file_digest(h,'sha256').hexdigest()!=HASH: raise RuntimeError('SHA-256 mismatch')
    dest.with_suffix('.part').replace(dest)
    for piece in parts: piece.unlink()
with dest.open('rb') as h: assert hashlib.file_digest(h,'sha256').hexdigest()==HASH
print('verified',dest)
