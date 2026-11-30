"""Redraw flat PNG-only geometry figures in the hand-drawn palette: fills recoloured to the
shared watercolor tones and textured, outlines/labels given the pencil wobble. Pixels never move
beyond a ~1px wobble, so shapes and proportions stay exact. Usage: python3 redraw_flat_shapes.py <originals_dir>"""
import sys, os, glob, io, base64, subprocess
import numpy as np
from PIL import Image
DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'exercise-images')
TONES = {(148,203,242):(127,184,230),(244,166,201):(235,160,188),(171,221,182):(134,207,163),(255,223,122):(244,206,114)}
def b64(a):
    b=io.BytesIO(); Image.fromarray(a.astype('uint8'),'RGBA').save(b,'PNG'); return base64.b64encode(b.getvalue()).decode()
def build(p,out):
    im=np.asarray(Image.open(p).convert('RGB')).astype(int); h,w=im.shape[:2]
    lum=im.mean(2); dark=lum<120; bg=(im.min(2)>235)
    fill=np.zeros((h,w,4)); line=np.zeros((h,w,4))
    sat=~dark&~bg
    px=im[sat]; keys=np.array(list(TONES)); new=np.array(list(TONES.values()))
    idx=((px[:,None,:]-keys[None])**2).sum(2).argmin(1)
    shade=(px.mean(1)/keys[idx].mean(1))[:,None]  # keep light/dark faces of solids
    fill[sat,:3]=np.clip(new[idx]*shade,0,255); fill[sat,3]=255
    a=np.clip((160-lum)/80,0,1); line[...,:3]=(47,59,76); line[...,3]=a*255
    wob=max(2,w/600)
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}"><defs>
<filter id="wash" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="3" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.55 1" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in" result="t"/><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="t" in2="n" scale="{wob:.1f}" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="pen" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="{wob:.1f}" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<rect width="{w}" height="{h}" fill="#FFFBF2"/><image width="{w}" height="{h}" href="data:image/png;base64,{b64(fill)}" filter="url(#wash)"/><image width="{w}" height="{h}" href="data:image/png;base64,{b64(line)}" filter="url(#pen)"/></svg>'''
    open('/tmp/_f.svg','w').write(svg); subprocess.check_call(['rsvg-convert','/tmp/_f.svg','-o',out])
if __name__=='__main__':
    for p in sorted(glob.glob(os.path.join(sys.argv[1],'*.png'))):
        if 'cuadricula' in p: continue
        build(p, os.path.join(DIR, os.path.basename(p))); print('ok', os.path.basename(p))
