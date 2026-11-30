import zlib
"""Re-style geometry exercise SVGs as hand-drawn watercolor without moving any vertex.
Geometry stays exact: only a sub-pixel-scale pencil wobble, paper tone and
watercolor texture are added; labels stay crisp. Run: python3 handdrawn_geometry.py"""
import re, os, subprocess, sys
DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'exercise-images')
KINDS = ['shape','shapes','shape_pattern','rectangle','rect_options','plane','cuadricula','cuboid',
         'two_cubes','cylinder_net','triangle_angles','triangle_sides','quad_angles','symmetry_point']
# watercolor tones (Eureka palette, same hue family as originals so "the blue one" stays blue)
TONES = {'blue':'#7FB8E6','red':'#E0604F','green':'#86CFA3','gold':'#F4CE72','purple':'#B8A6E8','plain':'#F3EEE3'}
DEFS = '''<filter id="hd-pencil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="{w}" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="hd-wash" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="3" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.55 1" result="a"/><feComposite in="SourceGraphic" in2="a" operator="in" result="t"/><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="t" in2="n" scale="{w}" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="hd-paper"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0.06 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>'''
def restyle(svg):
    if 'hd-pencil' in svg: return None
    vb = re.search(r'viewBox="([\d.\-]+)[ ,]+([\d.\-]+)[ ,]+([\d.]+)[ ,]+([\d.]+)"', svg)
    w = float(vb.group(3)) if vb else 1000
    wob = round(max(1.6, w/420), 2)
    for k,v in TONES.items(): svg = svg.replace(f'url(#{k})', v)
    svg = re.sub(r'url\(#[^)]+\)', '#9CC3E4', svg)  # any other gradient -> soft blue
    # drop glossy highlights (white ovals) – they read as 3D plastic, not paper
    svg = re.sub(r'<ellipse[^>]*fill="white"[^>]*opacity="[^"]*"[^>]*/>', '', svg)
    svg = svg.replace('#273E58','#2F3B4C').replace('#243C55','#2F3B4C')
    svg = re.sub(r'\s*font-weight="[^"]*"', '', svg)
    svg = re.sub(r'font-family="[^"]*"', 'font-family="Comic Neue, Comic Sans MS, Nunito, sans-serif" font-weight="700"', svg)
    m = re.match(r'(\s*<svg[^>]*>)(.*)</svg>\s*$', svg, re.S)
    head, body = m.group(1), m.group(2)
    body = re.sub(r'<defs>.*?</defs>', '', body, flags=re.S)
    # background: first full rect white -> cream paper
    body = re.sub(r'^(<rect[^>]*?)fill="(?:white|#fff(?:fff)?|#FFFFFF)"', r'\1fill="#FFFBF2"', body, count=1)
    texts = re.findall(r'<text\b.*?</text>', body, re.S)
    shapes = re.sub(r'<text\b.*?</text>', '', body, flags=re.S)
    defs = '<defs>'+DEFS.replace('{w}', str(wob))+'</defs>'
    # per element: textured watercolor fill, then its pencil outline (keeps stacking order)
    els = re.findall(r'<[a-z]+\b[^>]*/>', shapes)
    if '<g' in shapes or len(''.join(els)) < len(shapes.strip()) - 5:
        els = [shapes]
    if len(els) > 30:  # dense grids: two passes keep rendering fast
        f2 = re.sub(r'stroke="[^"]*"', 'stroke="none"', shapes); l2 = re.sub(r'fill="(?!none)[^"]*"', 'fill="none"', shapes)
        return head + defs + f'<g filter="url(#hd-wash)">{f2}</g><g filter="url(#hd-pencil)" stroke-linecap="round">{l2}</g>' + ''.join(texts) + '</svg>'
    out = []
    for e in els:
        fill = re.sub(r'stroke="[^"]*"', 'stroke="none"', e)
        line = re.sub(r'fill="(?!none)[^"]*"', 'fill="none"', e)
        out.append(f'<g filter="url(#hd-wash)">{fill}</g>')
        if 'stroke=' in e: out.append(f'<g filter="url(#hd-pencil)" stroke-linecap="round">{line}</g>')
    return head + defs + ''.join(out) + ''.join(texts) + '</svg>'
def main(only=None):
    done=[]; missing=[]
    for f in sorted(os.listdir(DIR)):
        if not f.endswith('.png'): continue
        kind = f.rsplit('__',1)[-1][:-4]
        if only!=['ALL'] and (kind not in KINDS or (only and kind not in only)): continue
        if os.environ.get('SHARD') and zlib.crc32(f.encode())%int(os.environ['SHARDS'])!=int(os.environ['SHARD']): continue
        svgp = os.path.join(DIR, f[:-4]+'.svg')
        if not os.path.exists(svgp): missing.append(f); continue
        src = open(svgp).read(); out = restyle(src)
        if out is None: continue
        pngp = os.path.join(DIR, f)
        wpx = subprocess.check_output(['python3','-c',f"import struct;d=open('{pngp}','rb').read(24);print(struct.unpack('>I',d[16:20])[0])"]).decode().strip()
        open(svgp,'w').write(out)
        subprocess.check_call(['rsvg-convert','-w',wpx,'-b','#FFFBF2',svgp,'-o',pngp])
        done.append(f)
    print('restyled',len(done)); print('no svg source:',missing)
if __name__=='__main__': main(sys.argv[1:] or None)
