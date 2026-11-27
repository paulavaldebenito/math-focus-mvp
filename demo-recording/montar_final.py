#!/usr/bin/env python3
"""Arma el video final de postulación (vertical 1080×1920, 30 fps, ~2:00) con subtítulos del guion.

Toma los clips de la app que grabó grabar.mjs (demo-recording/clips/) y los clips de los niños
declarados en demo-recording/ninos.json. Si un clip de niños todavía no está, deja en su lugar una
claqueta con lo que va ahí, así el corte se puede revisar completo desde ya.

    python3 demo-recording/montar_final.py            # → ~/Desktop/Eureka-video/eureka-startup-chile.mp4 (+ .srt)

Los subtítulos salen del guion (GUION, abajo) y se queman en el video; además se escribe el .srt
para subirlo aparte (Instagram, YouTube, LinkedIn).
"""
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).resolve().parent
REPO = HERE.parent
CLIPS = HERE / "clips"
WORK = HERE / ".montaje"
OUT_DIR = Path.home() / "Desktop" / "Eureka-video"
OUT = OUT_DIR / "eureka-startup-chile.mp4"
FFMPEG = os.environ.get("FFMPEG", str(Path.home() / ".cache/eureka-ffmpeg/node_modules/ffmpeg-static/ffmpeg"))
W, H, FPS = 1080, 1920, 30

# Marca (del logo): azul petróleo, turquesa, coral, amarillo y crema de la app.
NAVY, TEAL, CORAL, YELLOW, CREAM, INK = "#134A63", "#2BA6A4", "#F08068", "#F2B33D", "#FBF3E3", "#3A2A1A"
AVENIR = "/System/Library/Fonts/Avenir Next.ttc"
FACE = {"bold": 0, "demi": 2, "medium": 5, "regular": 7, "heavy": 8}
LOGO = REPO / "client/public/brand/eureka-logo.png"


def font(size, face="demi"):
    return ImageFont.truetype(AVENIR, size, index=FACE[face])


# ── Guion: secciones, narración (subtítulos) y tomas ──────────────────────────────────────────────
# Toma de la app: ("app", clip, desde, hasta, velocidad). Toma de niños: ("ninos", clave, segundos).
# Tarjetas propias: ("tarjetas", segundos) y ("cierre", segundos).
GUION = [
    ("Gancho", None,
     "Para muchos niños, equivocarse en matemáticas es frustrante. Eureka Latam cambia eso.",
     [("ninos", "WA0031_cara", 6.0)]),
    ("Intereses y mascota", "Elige lo que le gusta",
     "Cada niño parte eligiendo lo que le gusta, como fútbol o dinosaurios, y una mascota que lo acompaña. "
     "Todos sus ejercicios hablan de esos intereses.",
     [("ninos", "WA0031_grilla", 2.0), ("app", "01_intereses", 0.6, 7.4, 1.35), ("app", "02_mascota", 5.6, 16.4, 2.0)]),
    ("Respira y salta", "Se regula",
     "Antes de empezar, se regula: una respiración de abeja para calmarse y unos saltos para activar el cuerpo. "
     "Así llega tranquilo y con energía.",
     [("app", "03_respiracion", 1.0, 5.8, 1.0), ("ninos", "WA0035", 2.2), ("app", "04_saltar", 1.2, 7.4, 1.4),
      ("ninos", "WA0030", 1.4), ("ninos", "WA0028", 1.4)]),
    ("Se equivoca", "El motor detecta el error",
     "Aquí piensa que un cuarto es más que un medio, porque cuatro es mayor que dos. "
     "Eureka no le dice «incorrecto»: su motor detecta que es un error conceptual y le explica justo eso.",
     [("ninos", "papa_toma1", 3.0), ("app", "05_error", 0.4, 12.4, 1.0), ("ninos", "WA0031_cara", 2.5)]),
    ("Aprende", "Aprende con las manos",
     # Los 5 tipos que el motor distingue de verdad (tabla ErrorType): E1 concepto; E2 procedimiento y
     # cálculo; E3 comprensión de la pregunta y uso de los datos.
     "El motor distingue cinco tipos de error: de concepto, de procedimiento, de cálculo, "
     "de comprensión de la pregunta y de uso de los datos. "
     "Con piezas que puede girar y arrastrar, el niño descubre que más partes son partes más pequeñas. "
     "Un error, una regla, un ejercicio.",
     [("app", "05_error", 13.5, 18.5, 1.5), ("ninos", "papa_toma2", 2.5), ("app", "06_fracciones", 3.0, 12.5, 1.6),
      ("app", "06_fracciones", 15.0, 24.0, 2.0), ("app", "06_fracciones", 29.5, 34.0, 1.0),
      ("app", "07_estrella", 3.0, 6.6, 1.0), ("ninos", "WA0031_cara", 1.6)]),
    ("La familia", "La familia acompaña",
     "En casa, la familia ve en su panel cómo se sintió su hijo, qué está aprendiendo "
     "y un juego concreto para practicar juntos.",
     [("ninos", "papa_panel", 2.5), ("app", "08_panel", 0.3, 3.8, 1.0), ("app", "08_panel", 41.0, 47.0, 1.4),
      ("app", "08_panel", 48.0, 56.0, 1.8)]),
    ("La diferencia", None,
     "Otras apps solo dicen correcto o incorrecto. Los videos explican igual para todos. "
     "Eureka entiende por qué te equivocaste.",
     [("tarjetas", 10.0)]),
    ("Estado y cierre", None,
     "Eureka ya es un producto funcional, con ejercicios de primero a sexto básico. "
     "Hoy 14 familias pagan por usarlo y 200 están en lista de espera. "
     "Eureka Latam: matemáticas que entienden cómo piensas.",
     [("ninos", "WA0033", 2.2), ("ninos", "WA0034", 2.2), ("ninos", "WA0036", 2.2), ("ninos", "WA0037", 2.2),
      ("ninos", "living_1911", 2.2), ("ninos", "nina_alfombra", 2.2), ("cierre", 6.8)]),
]

# Qué va en cada clip de niños (para la claqueta y para ninos.json).
NINOS = {
    "WA0031_cara": "Niño frente al notebook · momento con su cara (WA0031)",
    "WA0031_grilla": "Niño eligiendo en la grilla · inicio de WA0031",
    "WA0035": "Niñas con la mano en la boca · respiración (WA0035)",
    "WA0030": "Niño saltando en el comedor (WA0030)",
    "WA0028": "Niño saltando en la colchoneta (WA0028)",
    "papa_toma1": "Papá y niño · toma 1",
    "papa_toma2": "Papá y niño · toma 2",
    "papa_panel": "Papá revisando el panel",
    "WA0033": "Montaje de cierre (WA0033)",
    "WA0034": "Montaje de cierre (WA0034)",
    "WA0036": "Montaje de cierre (WA0036)",
    "WA0037": "Montaje de cierre (WA0037)",
    "living_1911": "El living del 19/11",
    "nina_alfombra": "Niña en la alfombra",
}


def run(args):
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", *map(str, args)], check=True)


ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", FPS, "-an"]


# ── Gráficas (PIL) ───────────────────────────────────────────────────────────────────────────────
APP_W = 790
APP_H = APP_W * 16 // 9  # 1493
APP_X, APP_Y = (W - APP_W) // 2, 190
RADIUS = 52


def rounded_mask(w, h, r):
    m = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255)
    return m


def pill(draw, xy, text, fnt, fill, color):
    x, y = xy
    tw = draw.textlength(text, font=fnt)
    pad_x, h = 30, fnt.size + 26
    draw.rounded_rectangle((x, y, x + tw + 2 * pad_x, y + h), h // 2, fill=fill)
    draw.text((x + pad_x, y + h / 2), text, font=fnt, fill=color, anchor="lm")
    return tw + 2 * pad_x


def app_background(kicker, num):
    """Fondo crema con el número y nombre de la sección, la marca y la sombra del teléfono."""
    bg = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(bg)
    # Trama de puntos suave, como la app.
    for yy in range(0, H, 36):
        for xx in range(0, W, 36):
            d.ellipse((xx + 16, yy + 16, xx + 20, yy + 20), fill="#F1E5CC")
    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rounded_rectangle((APP_X, APP_Y + 18, APP_X + APP_W, APP_Y + APP_H + 18), RADIUS, fill=110)
    shadow = shadow.filter(ImageFilter.GaussianBlur(28))
    bg = Image.composite(Image.new("RGB", (W, H), "#B8A27A"), bg, shadow)
    d = ImageDraw.Draw(bg)
    d.rounded_rectangle((APP_X - 4, APP_Y - 4, APP_X + APP_W + 4, APP_Y + APP_H + 4), RADIUS + 4, fill="#E8D9B8")
    # Rótulo de sección arriba a la izquierda, logo a la derecha.
    if kicker:
        pill(d, (APP_X, 70), kicker, font(36, "demi"), NAVY, "white")
    logo = Image.open(LOGO).convert("RGBA")
    logo.thumbnail((128, 88))
    bg.paste(logo, (APP_X + APP_W - logo.width, 52), logo)
    return bg


def slate(key):
    """Claqueta para un clip de niños que todavía no está."""
    im = Image.new("RGB", (W, H), NAVY)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((90, 640, W - 90, 1280), 40, outline=YELLOW, width=6)
    d.text((W / 2, 730), "CLIP DE NIÑOS", font=font(40, "bold"), fill=YELLOW, anchor="mm")
    desc = NINOS[key]
    lines = wrap(desc, font(58, "demi"), W - 260)
    y = 900 - (len(lines) - 1) * 38
    for ln in lines:
        d.text((W / 2, y), ln, font=font(58, "demi"), fill="white", anchor="mm")
        y += 76
    d.text((W / 2, 1200), f"ninos.json: {key}", font=font(34, "regular"), fill="#9CC3D3", anchor="mm")
    return im


def wrap(text, fnt, maxw):
    words, lines, cur = text.split(), [], ""
    probe = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    for w_ in words:
        t = f"{cur} {w_}".strip()
        if probe.textlength(t, font=fnt) <= maxw:
            cur = t
        else:
            lines.append(cur)
            cur = w_
    if cur:
        lines.append(cur)
    return lines


def cards_frames():
    """«La diferencia»: tres tarjetas que aparecen de a una; la de Eureka, destacada."""
    rows = [
        ("Otras apps", "Solo dicen «correcto» o «incorrecto».", "✕", "#FFFFFF", INK, CORAL),
        ("Videos", "Explican igual para todos.", "✕", "#FFFFFF", INK, CORAL),
        ("Eureka", "Entiende por qué te equivocaste.", "✓", NAVY, "white", TEAL),
    ]
    frames = []
    for k in range(1, 4):
        im = Image.new("RGB", (W, H), CREAM)
        d = ImageDraw.Draw(im)
        d.text((W / 2, 300), "La diferencia", font=font(84, "bold"), fill=NAVY, anchor="mm")
        for i, (title, body, mark, fill, color, accent) in enumerate(rows[:k]):
            top = 470 + i * 360
            d.rounded_rectangle((90, top, W - 90, top + 300), 44, fill=fill, outline="#E8D9B8" if fill == "#FFFFFF" else fill, width=4)
            d.ellipse((140, top + 95, 250, top + 205), fill=accent)
            d.text((195, top + 150), mark, font=ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Unicode.ttf", 64), fill="white", anchor="mm")
            d.text((290, top + 105), title, font=font(60, "bold"), fill=color, anchor="lm")
            for j, ln in enumerate(wrap(body, font(42, "medium"), W - 90 - 290 - 50)):
                d.text((290, top + 175 + j * 54), ln, font=font(42, "medium"), fill=color, anchor="lm")
        frames.append(im)
    return frames


def end_card():
    im = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(im)
    logo = Image.open(LOGO).convert("RGBA")
    logo.thumbnail((720, 520))
    im.paste(logo, ((W - logo.width) // 2, 520), logo)
    d.text((W / 2, 1180), "Matemáticas que entienden", font=font(62, "demi"), fill=NAVY, anchor="mm")
    d.text((W / 2, 1260), "cómo piensas", font=font(62, "demi"), fill=NAVY, anchor="mm")
    pill_w = d.textlength("eurekalatam.com", font=font(50, "bold")) + 80
    d.rounded_rectangle(((W - pill_w) / 2, 1370, (W + pill_w) / 2, 1460), 45, fill=TEAL)
    d.text((W / 2, 1415), "eurekalatam.com", font=font(50, "bold"), fill="white", anchor="mm")
    return im


# ── Tomas ────────────────────────────────────────────────────────────────────────────────────────
def still_segment(img, seconds, out, zoom=0.00045):
    """Imagen fija con un acercamiento lento (nada queda quieto en pantalla)."""
    src = WORK / f"{out.stem}.png"
    img.save(src)
    n = int(round(seconds * FPS))
    run(["-loop", "1", "-framerate", FPS, "-i", src, "-frames:v", n,
         "-vf", f"scale=2160:3840,zoompan=z='1+{zoom}*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS}",
         *ENC, out])


def app_segment(clip, t0, t1, speed, kicker, num, out):
    bg = WORK / f"bg-{num}.png"
    if not bg.exists():
        app_background(kicker, num).save(bg)
    mask = WORK / "mask.png"
    if not mask.exists():
        rounded_mask(APP_W, APP_H, RADIUS).save(mask)
    dur = (t1 - t0) / speed
    run(["-loop", "1", "-i", bg, "-ss", t0, "-to", t1, "-i", CLIPS / f"{clip}.mp4", "-loop", "1", "-i", mask,
         "-filter_complex",
         f"[1:v]setpts=(PTS-STARTPTS)/{speed},fps={FPS},scale={APP_W}:{APP_H}:flags=lanczos,format=rgba[a];"
         f"[2:v]format=gray[m];[a][m]alphamerge[am];[0:v][am]overlay={APP_X}:{APP_Y}:shortest=1,format=yuv420p",
         "-t", f"{dur:.3f}", *ENC, out])
    return dur


def kid_segment(key, seconds, out, cfg):
    entry = cfg.get(key) or {}
    path = entry.get("archivo")
    if path and Path(os.path.expanduser(path)).exists():
        start = float(entry.get("desde", 0))
        run(["-ss", start, "-i", os.path.expanduser(path), "-t", seconds,
             "-vf", f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},setsar=1", *ENC, out])
        return True
    still_segment(slate(key), seconds, out, zoom=0.0002)
    return False


# ── Subtítulos ───────────────────────────────────────────────────────────────────────────────────
SUB_FONT = 54
SUB_MAXW = 920
# No se corta una línea ni un bloque justo después de estas palabras.
WEAK = set("a al con de del el en es la las lo los más mi no o para por que se su sus te un una y".split())


def balanced_lines(words, fnt):
    """Una o dos líneas parejas (corta donde las dos quedan más iguales)."""
    probe = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    width = lambda ws: probe.textlength(" ".join(ws), font=fnt)
    if width(words) <= SUB_MAXW * 0.8 or len(words) < 3:
        return [" ".join(words)]
    best = min(range(1, len(words)), key=lambda k: abs(width(words[:k]) - width(words[k:])) + (0 if re.search(r"[,:;]$", words[k - 1]) else 60) + (400 if words[k - 1].lower() in WEAK else 0))
    return [" ".join(words[:best]), " ".join(words[best:])]


def chunk_text(text):
    """Bloques de 1–2 líneas parejas: una frase por bloque si cabe; si no, se parte en la puntuación
    más centrada (o, sin puntuación, por la mitad), nunca dejando una palabra sola."""
    fnt = font(SUB_FONT, "demi")
    probe = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    fits = lambda ws: all(probe.textlength(l, font=fnt) <= SUB_MAXW for l in balanced_lines(ws, fnt))

    def split(ws):
        if fits(ws):
            return [ws]
        n = len(" ".join(ws))
        ok = lambda k: min(len(" ".join(ws[:k])), len(" ".join(ws[k:]))) >= 0.3 * n
        cand = [k for k in range(2, len(ws) - 1) if re.search(r"[,:;]$", ws[k - 1]) and ok(k)] or list(range(2, len(ws) - 1))
        k = min(cand, key=lambda k: abs(len(" ".join(ws[:k])) - len(" ".join(ws[k:]))) + (40 if ws[k - 1].lower() in WEAK else 0))
        return split(ws[:k]) + split(ws[k:])

    chunks = []
    for sentence in re.split(r"(?<=[.])\s+", text.strip()):
        chunks += split(sentence.split())
    return ["\\N".join(balanced_lines(c, fnt)) for c in chunks]


def cues_for(text, start, end):
    """Reparte el tiempo de la sección entre sus subtítulos según el largo de cada uno."""
    chunks = chunk_text(text)
    total = sum(len(c) for c in chunks)
    t, span, cues = start + 0.15, (end - start - 0.3), []
    for c in chunks:
        d = span * len(c) / total
        cues.append((t, t + d - 0.06, c))
        t += d
    return cues


def ts_ass(t):
    return f"{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}"


def ts_srt(t):
    ms = int(round(t * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def write_subs(cues, ass_path, srt_path):
    # Caja azul petróleo semitransparente, texto blanco: se lee sobre la app y sobre los videos.
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Guion,Avenir Next,{SUB_FONT},&H00FFFFFF,&H00FFFFFF,&H1A634A13,&H00000000,-1,0,0,0,100,100,0,0,3,18,0,2,80,80,92,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    with open(ass_path, "w") as f:
        f.write(head)
        for a, b, c in cues:
            f.write(f"Dialogue: 0,{ts_ass(a)},{ts_ass(b)},Guion,,0,0,0,,{{\\fad(120,120)}}{c}\n")
    with open(srt_path, "w") as f:
        for i, (a, b, c) in enumerate(cues, 1):
            f.write(f"{i}\n{ts_srt(a)} --> {ts_srt(b)}\n{c.replace(chr(92) + 'N', chr(10))}\n\n")


# ── Armado ───────────────────────────────────────────────────────────────────────────────────────
def main():
    missing_app = [c for c in {s[1] for _, _, _, shots in GUION for s in shots if s[0] == "app"} if not (CLIPS / f"{c}.mp4").exists()]
    if missing_app:
        sys.exit(f"Faltan clips de la app en {CLIPS}: {missing_app}. Corre primero grabar.mjs.")
    cfg_path = HERE / "ninos.json"
    if not cfg_path.exists():
        cfg_path.write_text(json.dumps({k: {"archivo": "", "desde": 0, "_que_va": v} for k, v in NINOS.items()}, ensure_ascii=False, indent=2))
    cfg = json.loads(cfg_path.read_text())

    shutil.rmtree(WORK, ignore_errors=True)
    WORK.mkdir()
    segs, cues, t, pending, report = [], [], 0.0, [], []
    for num, (name, kicker, text, shots) in enumerate(GUION, 1):
        start = t
        for k, shot in enumerate(shots):
            out = WORK / f"s{num:02d}-{k:02d}.mp4"
            if shot[0] == "app":
                t += app_segment(shot[1], shot[2], shot[3], shot[4], kicker, num, out)
            elif shot[0] == "ninos":
                if not kid_segment(shot[1], shot[2], out, cfg):
                    pending.append(shot[1])
                t += shot[2]
            elif shot[0] == "tarjetas":
                frames = cards_frames()
                parts = [shot[1] * 0.3, shot[1] * 0.3, shot[1] * 0.4]
                for j, (im, s) in enumerate(zip(frames, parts)):
                    o = WORK / f"s{num:02d}-{k:02d}-{j}.mp4"
                    still_segment(im, s, o)
                    segs.append(o)
                t += shot[1]
                continue
            elif shot[0] == "cierre":
                still_segment(end_card(), shot[1], out, zoom=0.00025)
                t += shot[1]
            segs.append(out)
        cues += cues_for(text, start, t)
        report.append((name, start, t))

    joined = WORK / "unido.mp4"
    (WORK / "lista.txt").write_text("\n".join(f"file '{s}'" for s in segs))
    run(["-f", "concat", "-safe", "0", "-i", WORK / "lista.txt", "-c", "copy", joined])

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    ass, srt = WORK / "guion.ass", OUT.with_suffix(".srt")
    write_subs(cues, ass, srt)
    total = t
    run(["-i", joined, "-vf",
         f"subtitles={ass}:fontsdir=/System/Library/Fonts,fade=t=in:st=0:d=0.4,fade=t=out:st={total - 0.6:.2f}:d=0.6",
         "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-r", FPS, "-an",
         "-movflags", "+faststart", OUT])

    print(f"\n✓ {OUT}  ({total:.1f} s)\n✓ {srt}\n")
    for name, a, b in report:
        print(f"  {int(a // 60)}:{a % 60:04.1f} – {int(b // 60)}:{b % 60:04.1f}  {name}")
    if pending:
        print(f"\nClaquetas en lugar de clips de niños ({len(set(pending))}): completa demo-recording/ninos.json:")
        for k in dict.fromkeys(pending):
            print(f"  · {k}: {NINOS[k]}")


if __name__ == "__main__":
    main()
