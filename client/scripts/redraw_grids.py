"""Redraw 10x10 percentage grids (PNG-only originals) as hand-drawn SVG.
Shaded cells are read from the original pixels; the label strip under the grid is reused as-is.
Usage: python3 redraw_grids.py <originals_dir>"""
import sys, os, glob, base64, io, subprocess
from PIL import Image
import numpy as np
sys.path.insert(0, os.path.dirname(__file__)); import handdrawn_geometry as H
DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'exercise-images')
def analyse(p):
    im = np.asarray(Image.open(p).convert('RGB')).astype(int); dark = im.sum(2) < 200
    cols = np.where(dark.sum(0) > dark.shape[0]*0.4)[0]; rows = np.where(dark.sum(1) > dark.shape[1]*0.4)[0]
    x0,x1,y0,y1 = cols.min(),cols.max(),rows.min(),rows.max()
    cw,ch = (x1-x0)/10,(y1-y0)/10; shaded=[]
    for r in range(10):
        for c in range(10):
            px = im[int(y0+(r+.5)*ch), int(x0+(c+.5)*cw)]
            if px[2] > px[0]+40: shaded.append((r,c))
    return im, (x0,y0,x1,y1), shaded
def build(p, out):
    im,(x0,y0,x1,y1),sh = analyse(p); h,w = im.shape[:2]; cw,ch=(x1-x0)/10,(y1-y0)/10
    els=[f'<rect x="{x0+c*cw:.1f}" y="{y0+r*ch:.1f}" width="{cw:.1f}" height="{ch:.1f}" fill="{"#7FB8E6" if (r,c) in sh else "#FFF6E2"}" stroke="#2F3B4C" stroke-width="3"/>' for r in range(10) for c in range(10)]
    label=''
    if h - y1 > 40:
        strip = Image.fromarray(im[y1+8:].astype('uint8')); b=io.BytesIO(); strip.save(b,'PNG')
        label=f'<image x="0" y="{y1+8}" width="{w}" height="{h-y1-8}" href="data:image/png;base64,{base64.b64encode(b.getvalue()).decode()}" style="mix-blend-mode:multiply"/>'
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><rect width="{w}" height="{h}" fill="#FFFBF2"/>{"".join(els)}</svg>'
    s=H.restyle(svg).replace('</svg>', label+'</svg>')
    open('/tmp/_g.svg','w').write(s); subprocess.check_call(['rsvg-convert','-b','#FFFBF2','/tmp/_g.svg','-o',out])
    return len(sh)
if __name__=='__main__':
    for p in sorted(glob.glob(os.path.join(sys.argv[1],'*__cuadricula.png'))):
        n=build(p, os.path.join(DIR, os.path.basename(p))); print(os.path.basename(p), n)
