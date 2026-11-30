"""Hand-drawn finish for geometry PNGs that have no SVG source: paper tone, grain and a
1px pencil wobble. Shapes and labels stay where they are. Idempotent via a marker list."""
import os, struct, subprocess, base64, json
DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'exercise-images')
DONE = os.path.join(os.path.dirname(__file__), 'handdrawn_raster_done.json')
K = ['shape','shapes','shape_pattern','rectangle','rect_options','plane','cuadricula','cuboid','two_cubes','cylinder_net','triangle_angles','triangle_sides','quad_angles','symmetry_point']
done = set(json.load(open(DONE))) if os.path.exists(DONE) else set()
for f in sorted(os.listdir(DIR)):
    if not f.endswith('.png') or f in done or f.rsplit('__',1)[-1][:-4] not in K or os.path.exists(os.path.join(DIR,f[:-4]+'.svg')): continue
    p = os.path.join(DIR, f); d = open(p,'rb').read(); w,h = struct.unpack('>II', d[16:24])
    b = base64.b64encode(d).decode()
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w}" height="{h}"><defs>
<filter id="f" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="{max(2,w/600):.1f}" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feFlood flood-color="#FFFBF2" result="paper"/><feBlend in="d" in2="paper" mode="multiply" result="m"/>
<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0.5 0 0 0 0 0.42 0 0 0 0 0.3 0 0 0 0.07 0" result="gg"/><feComposite in="gg" in2="m" operator="over"/></filter></defs>
<rect width="{w}" height="{h}" fill="#FFFBF2"/><image width="{w}" height="{h}" xlink:href="data:image/png;base64,{b}" filter="url(#f)"/></svg>'''
    open('/tmp/_r.svg','w').write(svg)
    subprocess.check_call(['rsvg-convert','/tmp/_r.svg','-o',p]); done.add(f)
json.dump(sorted(done), open(DONE,'w'), indent=0); print(len(done))
