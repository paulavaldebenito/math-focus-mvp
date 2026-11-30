"""Apply the shared hand-drawn restyle to question-bank SVGs in place (idempotent).
Only paper tone, watercolor texture and pencil wobble change; counts, colors and positions stay."""
import glob, os, re, sys, zlib
sys.path.insert(0, os.path.dirname(__file__))
from handdrawn_geometry import restyle
root = os.path.join(os.path.dirname(__file__), '..', 'public', 'banco-imagenes')
shard, shards = int(sys.argv[1]), int(sys.argv[2])
n = 0
for f in sorted(glob.glob(root + '/**/*.svg', recursive=True)):
    if zlib.crc32(f.encode()) % shards != shard: continue
    s = open(f).read()
    if 'hd-pencil' in s: continue
    # glossy highlights read as plastic, not paper
    s = re.sub(r'<ellipse[^>]*fill="#FFFFFF"[^>]*/>', '', s)
    # keep the card background crisp: pull it out before the wobble, paint it cream
    m = re.match(r'(\s*<svg[^>]*>(?:<title.*?</title>)?(?:<desc.*?</desc>)?)(<rect[^>]*/>)', s, re.S)
    bg = ''
    if m:
        bg = re.sub(r'fill="[^"]*"', 'fill="#FFFBF2"', m.group(2)); s = m.group(1) + s[m.end():]
    out = restyle(s)
    if out:
        out = out.replace('</defs>', '</defs>' + bg, 1)
        open(f, 'w').write(out); n += 1
print('shard', shard, 'restyled', n)
