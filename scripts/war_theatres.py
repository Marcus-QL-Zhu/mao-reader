"""A separate small-scale plate. Same Natural Earth 1:50m source and
equirectangular convention as geography.py. No modern political boundaries."""
from pathlib import Path
import json
from shapely import box, unary_union
from shapely.geometry import shape

root=Path(__file__).resolve().parents[1]
frame=box(4,13,148,74)

def contours(g):
    if g.is_empty:
        return ''
    if hasattr(g,'geoms'):
        return ''.join(contours(part) for part in g.geoms)
    if g.geom_type!='Polygon' or g.area<1.3:
        return ''
    return 'M'+' '.join(f'{(x-4)*2.5:.1f},{(74-y)*3:.1f}' for x,y in g.exterior.coords)+'Z'

def plate(name):
    path=root/'.cache'/'geography'/(name+'.geojson')
    raw=json.loads(path.read_bytes())
    polygons=[shape(f['geometry']) for f in raw['features']]
    pieces=[g.intersection(frame) for g in polygons if g.intersects(frame)]
    return contours(unary_union(pieces).simplify(.27))

if __name__=='__main__':
    p=root/'folio/period/theatres.json'
    result={k:plate(k) for k in ['land','lakes']}
    p.write_bytes((json.dumps(result,separators=(',',':'))+'\n').encode())
