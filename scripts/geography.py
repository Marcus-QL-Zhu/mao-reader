"""Create the static physical reference only. No modern country or province data.
Run once with Shapely 2 and the Natural Earth 1:50m GeoJSON in .cache/geography.
Coordinates in SVG units, equidistant cylindrical projection (standard parallel ~35°).
Political sketches and period annotations live in src/epochs.ts, not this file.
"""
from pathlib import Path
import json, hashlib, math
from shapely import box, unary_union
from shapely.geometry import shape
root=Path(__file__).resolve().parents[1]
frame=box(88,11,151,53)
def data(name):
    path=root/'.cache'/'geography'/(name+'.geojson')
    print(path.name, hashlib.sha256(path.read_bytes()).hexdigest())
    for f in json.loads(path.read_text(encoding='utf8'))['features']:
        g=shape(f['geometry'])
        if g.intersects(frame):
            yield f['properties'],g.intersection(frame)
def path(g,minimum=0):
    if g.is_empty:return ''
    if hasattr(g,'geoms'):return ''.join(path(h,minimum) for h in g.geoms)
    polygon=g.geom_type=='Polygon'
    if polygon and g.area<minimum:return ''
    if not polygon and g.length<.1:return ''
    coords=g.exterior.coords if polygon else g.coords
    return 'M'+' '.join(f'{(x-100)*32:.1f},{(45-y)*39:.1f}' for x,y in coords)+('Z' if polygon else '')
# The downstream Huang He changed course in 1938 and again in 1947. Omit it.
land=unary_union([g for p,g in data('land')]).simplify(.018)
lakes=unary_union([g for p,g in data('lakes')]).simplify(.012)
rivers=[(p['name'],g) for p,g in data('rivers_lake_centerlines') if p['name'] in {'Yangtze','Chang Jiang','Han','Gan','Xi','Xun','Yuan','Jinsha','Min','Songhua','Liao','Huang'}]
rivers=[(n,g.intersection(box(88,12,113.5,53)) if n=='Huang' else g) for n,g in rivers]
result={'land':path(land,.008),'lakes':path(lakes,.01),
        'rivers':path(unary_union([g for n,g in rivers if n not in ['Yangtze','Chang Jiang']]).simplify(.026)),
        'yangtze':path(unary_union([g for n,g in rivers if n in ['Yangtze','Chang Jiang']]).simplify(.018))}
print({k:len(v) for k,v in result.items()})
(root/'src'/'physical.json').write_text(json.dumps(result,separators=(',',':'))+'\n',encoding='utf8')
