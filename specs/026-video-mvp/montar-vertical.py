#!/usr/bin/env python3
"""Arma el video vertical del MVP (9:16, 1080×1920, 120 s) según specs/026-video-mvp/guion-vertical.md,
con las tomas de e2e/demo/video-vertical.spec.ts y los videos propios de Paula.

    python3 specs/026-video-mvp/montar-vertical.py [--testimonio ARCH [--desde S --hasta S]]
        [--cocina ARCH] [--meditacion ARCH] [--movimiento ARCH] [--cierre ARCH]

Cada video propio es opcional: si falta, en su lugar va una tarjeta que dice qué toma va ahí.
Una sola tipografía y un solo tamaño en todos los textos. Sin audio: la voz se graba encima.
Resultado: ~/Desktop/Eureka-video/eureka-mvp-vertical.mp4
"""
import argparse
import glob
import json
import os
import subprocess
import tempfile

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.expanduser("~/Desktop/Eureka-video/eureka-mvp-vertical.mp4")
FF = os.path.expanduser("~/.cache/eureka-ffmpeg/node_modules/ffmpeg-static/ffmpeg")
BRAND = os.path.join(ROOT, "client/public/brand")
W, H, FPS = 1080, 1920, 30
TOTAL = 120.0

CREAM = (251, 248, 241)
NAVY = (19, 74, 99)
TEAL = (43, 166, 164)
FONT = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf", 58)  # una sola, un tamaño
PHONE_H = 1480
PHONE_W = round(780 * PHONE_H / 1688)
PHONE_X, PHONE_Y = (W - PHONE_W) // 2, 380

# Escenas: (tipo, fuente, desde, hasta o duración, texto). «app:<toma>» usa las marcas de la toma.
# Las duraciones son las del guion; los cortes de la app se estiran o acortan para calzar.
SCENES = [
    ("propio", "cocina", None, 10.0, "1/4 > 1/2 ?"),
    ("app", "practica", "intereses", 7.0, "¿Qué te gusta más?"),
    ("app", "practica", "respiracion", 5.0, "Antes de empezar, respira"),
    ("propio", "meditacion", None, 3.5, "Antes de empezar, respira"),
    ("app", "practica", "movimiento", 3.5, "...y muévete"),
    ("propio", "movimiento", None, 3.0, "...y muévete"),
    ("app", "practica", "pregunta", 13.0, "Se equivoca. Pero Eureka no le dice «incorrecto»"),
    ("app", "practica", "regla", 13.0, "Más partes = partes más pequeñas"),
    ("app", "practica", "tres_d", 25.0, "¿Cuál cubre más del entero?"),
    ("app", "practica", "acierta", 10.0, "Un error, una regla, un ejercicio"),
    ("app", "familia", "tema", 10.0, "Y en la casa, la familia sabe cómo seguir"),
    ("comparacion", None, None, 9.0, ""),
    ("propio", "cierre", None, 8.0, "Eureka. Matemáticas que entienden cómo piensas"),
]
# Hasta dónde llega cada corte de la app: una marca final, o cuántos segundos de la toma se usan.
APP_END = {"intereses": 6.0, "respiracion": 6.0, "movimiento": 4.5, "pregunta": "regla",
           "regla": "regla_fin", "tres_d": "acierta", "acierta": "acierta_fin", "tema": "fin"}
TAKES = {"practica": "*vertical-1-*-celular-hd", "familia": "*vertical-2-*-celular-hd",
         "movimiento1b": "*vertical-3-*-celular-hd"}  # perfil demo de 1°: «Da 11 saltitos…»


def run(args):
    subprocess.run([FF, "-y", "-loglevel", "error", *args], check=True)


def wrap(d, text, width):
    lines, line = [], ""
    for word in text.split():
        test = f"{line} {word}".strip()
        if d.textlength(test, font=FONT) <= width:
            line = test
        else:
            lines.append(line)
            line = word
    return lines + [line] if line else lines


def frame(text, phone=True, extra=None):
    im = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(im)
    d.ellipse((-300, -360, 520, 300), fill=(214, 238, 236))
    d.ellipse((620, 1560, 1500, 2300), fill=(250, 226, 216))
    if phone:
        d.rounded_rectangle((PHONE_X - 14, PHONE_Y - 14, PHONE_X + PHONE_W + 14, PHONE_Y + PHONE_H + 14), radius=44, fill=NAVY)
    y = 90
    for line in wrap(d, text, W - 140):
        d.text(((W - d.textlength(line, font=FONT)) / 2, y), line, font=FONT, fill=NAVY)
        y += 74
    if extra:
        extra(im, d)
    return im


def comparison(im, d):
    rows = [("Otras apps", "correcto o incorrecto"), ("Videos", "la misma explicación para todos"), ("Eureka", "entiende por qué te equivocaste")]
    y = 520
    for i, (who, what) in enumerate(rows):
        fill = (255, 255, 255) if i < 2 else (214, 238, 236)
        d.rounded_rectangle((90, y, W - 90, y + 300), radius=36, fill=fill)
        d.text((140, y + 50), who, font=FONT, fill=TEAL if i == 2 else NAVY)
        for k, line in enumerate(wrap(d, what, W - 280)):
            d.text((140, y + 140 + k * 70), line, font=FONT, fill=NAVY)
        y += 360


def placeholder(label):
    def draw(im, d):
        d.rounded_rectangle((90, 600, W - 90, 1400), radius=40, outline=TEAL, width=6)
        for k, line in enumerate(wrap(d, f"Aquí va tu video: {label}", W - 260)):
            d.text(((W - d.textlength(line, font=FONT)) / 2, 900 + k * 74), line, font=FONT, fill=TEAL)
    return draw


def take_dir(name):
    # La toma de 1° se graba aparte (--output test-results-1b) para no borrar las de Tomás.
    found = glob.glob(os.path.join(ROOT, "e2e/test-results", TAKES[name])) + glob.glob(os.path.join(ROOT, "e2e/test-results-1b", TAKES[name]))
    if not found:
        raise SystemExit(f"Falta la toma «{name}»: graba con e2e/demo/video-vertical.spec.ts.")
    return found[0]


def app_clip(take, mark, dur, text, out, tmp):
    folder = take_dir(take)
    marks = json.load(open(os.path.join(folder, "marcas.json")))
    start = marks[mark]
    end = APP_END[mark]
    src_len = end if isinstance(end, float) else marks[end] - start
    speed = src_len / dur
    frame(text).save(f"{tmp}/f.png")
    run(["-loop", "1", "-i", f"{tmp}/f.png", "-ss", f"{start:.2f}", "-t", f"{src_len:.2f}", "-i", os.path.join(folder, "video.webm"),
         "-filter_complex",
         f"[1:v]setpts=(PTS-STARTPTS)/{speed:.4f},fps={FPS},scale={PHONE_W}:{PHONE_H}:flags=lanczos[v];"
         f"[0:v][v]overlay={PHONE_X}:{PHONE_Y}:shortest=1,format=yuv420p",
         "-t", f"{dur:.2f}", "-r", str(FPS), "-pix_fmt", "yuv420p", "-c:v", "libx264", "-crf", "18", out])
    return f"{take}:{mark} ×{1 / speed:.2f}"


# Escena en paralelo (pausa de movimiento): a la izquierda el celular con la app, a la derecha lo que
# pasa en la sala, al mismo tiempo. Mismo alto para los dos paneles.
PAR_W, PAR_Y = 480, 400
PAR_H = round(PAR_W * 1688 / 780)
PAR_LEFT, PAR_RIGHT = 40, 560


def parallel_frame(text):
    def draw(im, d):
        d.rounded_rectangle((PAR_LEFT - 12, PAR_Y - 12, PAR_LEFT + PAR_W + 12, PAR_Y + PAR_H + 12), radius=40, fill=NAVY)
        d.rounded_rectangle((PAR_RIGHT - 12, PAR_Y - 12, PAR_RIGHT + PAR_W + 12, PAR_Y + PAR_H + 12), radius=40, fill=TEAL)
        for x, label in ((PAR_LEFT, "La app"), (PAR_RIGHT, "En la casa")):
            d.text((x + (PAR_W - d.textlength(label, font=FONT)) / 2, PAR_Y + PAR_H + 50), label, font=FONT, fill=NAVY)
    return frame(text, phone=False, extra=draw)


def parallel_clip(take, mark, path, desde, foco, dur, text, out, tmp):
    """Celular (toma de la app, a velocidad real si alcanza) y video propio lado a lado.
    `foco` = coordenada x (en píxeles del video propio) que queda al centro del panel derecho."""
    folder = take_dir(take)
    start = json.load(open(os.path.join(folder, "marcas.json")))[mark]
    parallel_frame(text).save(f"{tmp}/p.png")
    probe = subprocess.run([FF, "-i", path], capture_output=True, text=True).stderr
    w, h = (int(v) for v in __import__("re").search(r", (\d{2,5})x(\d{2,5})", probe).groups())
    scaled_w = round(w * PAR_H / h)
    foco = w / 2 if foco is None else foco
    crop_x = min(max(round(foco * PAR_H / h) - PAR_W // 2, 0), max(scaled_w - PAR_W, 0))
    run(["-loop", "1", "-i", f"{tmp}/p.png",
         "-ss", f"{start:.2f}", "-t", f"{dur:.2f}", "-i", os.path.join(folder, "video.webm"),
         "-ss", f"{desde:.2f}", "-t", f"{dur:.2f}", "-i", path,
         "-filter_complex",
         f"[1:v]setpts=PTS-STARTPTS,fps={FPS},scale={PAR_W}:{PAR_H}:flags=lanczos,tpad=stop_mode=clone:stop_duration={dur:.2f}[a];"
         f"[2:v]setpts=PTS-STARTPTS,fps={FPS},scale=-2:{PAR_H}:flags=lanczos,crop={PAR_W}:{PAR_H}:{crop_x}:0[b];"
         f"[0:v][a]overlay={PAR_LEFT}:{PAR_Y}[ab];[ab][b]overlay={PAR_RIGHT}:{PAR_Y}:shortest=1,format=yuv420p",
         "-an", "-t", f"{dur:.2f}", "-r", str(FPS), "-pix_fmt", "yuv420p", "-c:v", "libx264", "-crf", "18", out])
    return f"{take}:{mark} ‖ propio"


def own_clip(path, dur, text, out, tmp, desde=0.0):
    """Video propio a pantalla completa (recortado a 9:16), con el texto arriba sobre una franja."""
    frame(text, phone=False).crop((0, 0, W, 360)).save(f"{tmp}/band.png")
    run(["-ss", f"{desde:.2f}", "-t", f"{dur:.2f}", "-i", path, "-i", f"{tmp}/band.png",
         "-filter_complex",
         f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS}[v];[v][1:v]overlay=0:0,format=yuv420p" if text else
         f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},format=yuv420p",
         "-an", "-t", f"{dur:.2f}", "-r", str(FPS), "-pix_fmt", "yuv420p", "-c:v", "libx264", "-crf", "18", out])


def still(im, dur, out, tmp):
    im.save(f"{tmp}/s.png")
    run(["-loop", "1", "-t", f"{dur:.2f}", "-i", f"{tmp}/s.png", "-vf", f"fps={FPS},format=yuv420p",
         "-r", str(FPS), "-pix_fmt", "yuv420p", "-c:v", "libx264", "-crf", "18", out])


def main():
    ap = argparse.ArgumentParser()
    for name in ("testimonio", "cocina", "meditacion", "movimiento", "cierre"):
        ap.add_argument(f"--{name}")
    ap.add_argument("--desde", type=float, default=0.0, help="segundo del testimonio donde empieza el corte")
    ap.add_argument("--hasta", type=float, help="segundo del testimonio donde termina el corte")
    ap.add_argument("--movimiento-desde", type=float, default=0.0, help="segundo del video de movimiento donde empieza")
    ap.add_argument("--movimiento-foco", type=float, help="x (px del video de movimiento) que queda al centro del panel")
    ap.add_argument("--paralelo", type=float, default=7.0, help="duración de la escena en paralelo (s)")
    a = ap.parse_args()
    own = {k: getattr(a, k) for k in ("cocina", "meditacion", "movimiento", "cierre")}

    scenes = list(SCENES)
    intro = []
    if a.testimonio:
        # El testimonio abre el video, seguido de «¿Y cómo se ve?», y reemplaza la escena de la cocina.
        hasta = a.hasta if a.hasta is not None else a.desde + 15.0
        intro = [("testimonio", None, None, hasta - a.desde, ""), ("tarjeta", None, None, 2.5, "¿Y cómo se ve?")]
        scenes = [s for s in scenes if s[1] != "cocina"]
    scenes = intro + scenes
    if a.movimiento:
        # Con video de movimiento, la app y la sala van en paralelo en una sola escena (no una tras otra).
        i = next(n for n, sc in enumerate(scenes) if sc[0] == "app" and sc[2] == "movimiento")
        scenes = [sc for sc in scenes if not (sc[0] == "propio" and sc[1] == "movimiento")]
        scenes[i] = ("paralelo", "movimiento1b", "movimiento", a.paralelo, "...y muévete")
    # Ajuste a 120 s: la diferencia se reparte entre los cortes de la app (no toca los videos propios).
    fixed = sum(s[3] for s in scenes if s[0] != "app")
    app = sum(s[3] for s in scenes if s[0] == "app")
    k = (TOTAL - fixed) / app
    if not 0.6 <= k <= 1.4:
        raise SystemExit(f"Los videos propios suman {fixed:.1f} s: no queda tiempo razonable para la app. Acorta el testimonio.")

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="eureka-vertical-")
    parts, t = [], 0.0
    for i, (kind, src, mark, dur, text) in enumerate(scenes):
        out = f"{tmp}/{i:02d}.mp4"
        if kind == "app":
            dur *= k
            note = app_clip(src, mark, dur, text, out, tmp)
        elif kind == "paralelo":
            note = parallel_clip(src, mark, a.movimiento, a.movimiento_desde, a.movimiento_foco, dur, text, out, tmp)
        elif kind == "testimonio":
            own_clip(a.testimonio, dur, "", out, tmp, desde=a.desde)
            note = "testimonio"
        elif kind == "tarjeta":
            still(frame(text, phone=False), dur, out, tmp)
            note = "tarjeta"
        elif kind == "comparacion":
            still(frame("", phone=False, extra=comparison), dur, out, tmp)
            note = "comparación"
        elif own.get(src):
            own_clip(own[src], dur, text, out, tmp)
            note = f"video propio ({src})"
        else:
            still(frame(text, phone=False, extra=placeholder(src)), dur, out, tmp)
            note = f"FALTA video propio ({src})"
        print(f"{t:6.1f}s  {dur:5.1f}s  {note:28s} {text}")
        t += dur
        parts.append(out)

    with open(f"{tmp}/lista.txt", "w") as f:
        f.writelines(f"file '{p}'\n" for p in parts)
    run(["-f", "concat", "-safe", "0", "-i", f"{tmp}/lista.txt", "-c", "copy", "-movflags", "+faststart", OUT])
    print(f"Listo: {OUT} ({t:.1f} s)")


if __name__ == "__main__":
    main()
