"""Decode open Mapzen Terrarium terrain into little-endian elevation samples for the offline Three.js atlas."""
import math
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import time, struct, requests
from PIL import Image
from io import BytesIO
ROOT=Path(__file__).resolve().parents[1]
folder=ROOT/'.cache'/'map'
folder.mkdir(exist_ok=True,parents=True)
def mercator(z,lon,lat):
    return 2**z*(lon+180)/360, 2**z*(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2
def data(t):
    z,x,y=t
    p=folder/f'{z}-{x}-{y}.png'
    for j in range(4):
        try:
            if not p.exists():
                r=requests.get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=35)
                r.raise_for_status()
                p.write_bytes(r.content)
            im=Image.open(BytesIO(p.read_bytes())).convert('RGB')
            assert im.size==(256,256)
            return t,im.load()
        except Exception as exc:
            print(t, str(exc)[:110],flush=True)
            time.sleep(1+j*2)
    raise RuntimeError(t)
def sample(name,z,bbox,cols,rows):
    w,s,e,n=bbox
    left,up=mercator(z,w,n)
    right,btm=mercator(z,e,s)
    tiles=[(z,x,y) for x in range(int(left),int(right)+1) for y in range(int(up),int(btm)+1)]
    with ThreadPoolExecutor(4) as ex:
        print('Getting',len(tiles),'tiles for',name,flush=True)
        raw=dict(ex.map(data,tiles))
    grid=[]
    for iy in range(rows):
        for ix in range(cols):
            x,y=mercator(z,w+(e-w)*ix/(cols-1),n+(s-n)*iy/(rows-1))
            r,g,b=raw[z,int(x),int(y)][int(256*x)%256,int(256*y)%256]
            grid.append(round(r*256+g+b/256-32768))
    assert max(grid)>500
    print(name,len(grid),min(grid),max(grid))
    (ROOT/'public'/'atlas'/f'{name}.bin').write_bytes(struct.pack('<'+'h'*len(grid),*grid))
sample('east',5,(100,21,145,45),361,217)
sample('xiang',8,(110.9,26.65,114.6,28.95),281,193)
sample('central',7,(109.5,28,124,39),311,251)
