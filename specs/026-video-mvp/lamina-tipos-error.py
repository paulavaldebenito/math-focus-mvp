"""Lámina «5 tipos de error y su intervención» a partir de las capturas reales de la app.

Entrada: ~/Desktop/Eureka-capturas/ (e2e/demo/capturas-tipos-error.spec.ts, con capturas.json).
Salida:  ~/Desktop/Eureka-capturas/lamina-5-tipos-de-error.png

Los textos de «Lo que ve la familia» se copian tal cual de HOME_TIPS
(client/src/screens/FamilyDashboardScreen.tsx); si cambian allá, hay que cambiarlos aquí.
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

DIR = Path.home() / "Desktop" / "Eureka-capturas"
FONT = "/System/Library/Fonts/Helvetica.ttc"

TYPES = [
    ("E1_OP", 1, "Conceptual", "Confusión de operación",
     "Antes de que calcule, pregúntale qué operación usaría y por qué — practicar esa decisión (sin resolver todavía) ayuda más que corregir el resultado final."),
    ("E2_RES", 2, "Procedimental", "Error de procedimiento",
     "Pídele que explique en voz alta cada paso que sigue para resolver el problema — así es más fácil notar juntos en qué paso se perdió."),
    ("E2_CAL", 2, "Procedimental", "Error de cálculo puntual",
     "Suele elegir bien el camino; unos minutos de cálculo mental al día, jugando, ayudan a que los números salgan con más soltura."),
    ("E3_PREG", 3, "Lectura", "No responde lo que se pregunta",
     "Antes de resolver, pídele que cuente el problema con sus propias palabras y diga qué le están preguntando, sin usar números todavía."),
    ("E3_DATO", 3, "Lectura", "Uso incorrecto de un dato",
     "Antes de resolver, que subraye o diga en voz alta los números importantes del problema, para no perder ni cambiar un dato."),
]
LEVEL_COLOR = {1: (196, 69, 54), 2: (214, 137, 16), 3: (41, 105, 176)}
INK, MUTED, BG, CARD = (34, 34, 40), (95, 95, 105), (250, 246, 238), (255, 255, 255)

# Recorte de las capturas (px de la captura 2x): fuera el encabezado (mascota, tema, nivel, avance)
# y el botón «Continuar». El ejercicio, la alternativa elegida, el feedback y el paso a paso quedan.
TOP_CROP, BOTTOM_CROP = 930, 230

COL_W, GAP, PAD = 600, 40, 80
SHOT_W = COL_W


def font(size, bold=False):
    return ImageFont.truetype(FONT, size, index=1 if bold else 0)


def wrap(draw, text, f, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=f) <= width:
            line = trial
        else:
            lines.append(line)
            line = word
    lines.append(line)
    return lines


def main():
    meta = json.loads((DIR / "capturas.json").read_text())
    files = {c["code"]: DIR / c["file"] for c in meta["captures"]}
    missing = [t[0] for t in TYPES if t[0] not in files]
    if missing:
        raise SystemExit(f"Faltan capturas: {missing}")

    shots = {}
    for code, path in files.items():
        im = Image.open(path).convert("RGB")
        im = im.crop((0, TOP_CROP, im.width, im.height - BOTTOM_CROP))
        shots[code] = im.resize((SHOT_W, round(im.height * SHOT_W / im.width)), Image.LANCZOS)
    shot_h = max(s.height for s in shots.values())

    W = PAD * 2 + COL_W * 5 + GAP * 4
    HEAD, COLHEAD, FAMILY, FOOT = 260, 210, 300, 230
    H = HEAD + COLHEAD + shot_h + 40 + FAMILY + FOOT
    page = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(page)

    d.text((PAD, 70), "Eureka · El motor clasifica cada error y responde según su tipo", font=font(64, True), fill=INK)
    d.text((PAD, 160), "Cada alternativa incorrecta del banco está clasificada en uno de 5 tipos de error. "
           "Capturas de la app real: lo que ve el niño al elegirla.", font=font(34), fill=MUTED)

    for i, (code, level, level_name, label, tip) in enumerate(TYPES):
        x = PAD + i * (COL_W + GAP)
        y = HEAD
        color = LEVEL_COLOR[level]
        d.rounded_rectangle((x, y, x + COL_W, y + 56), 28, fill=color)
        d.text((x + 24, y + 11), f"Nivel {level} · {level_name}", font=font(30, True), fill=(255, 255, 255))
        d.text((x, y + 76), label, font=font(38, True), fill=INK)
        d.text((x, y + 130), code, font=font(28), fill=MUTED)

        y = HEAD + COLHEAD
        shot = shots[code]
        page.paste(shot, (x, y))
        d.rectangle((x, y, x + COL_W - 1, y + shot.height - 1), outline=(220, 212, 198), width=2)

        y = HEAD + COLHEAD + shot_h + 40
        d.rounded_rectangle((x, y, x + COL_W, y + FAMILY - 30), 20, fill=CARD, outline=(220, 212, 198), width=2)
        d.text((x + 24, y + 20), "Lo que ve la familia", font=font(28, True), fill=color)
        ty = y + 66
        for line in wrap(d, tip, font(26), COL_W - 48):
            d.text((x + 24, ty), line, font=font(26), fill=INK)
            ty += 36

    y = H - FOOT + 20
    notes = [
        "Además, el motor usa el nivel del error: 2 errores conceptuales seguidos activan la regla TWO_CONCEPTUAL_ERRORS, "
        "que baja un nivel con apoyo visual. El panel docente agrupa a los estudiantes por tipo de error para reenseñar.",
        "Entorno de demostración con datos ficticios (cuenta demo «Tomás», 4° básico, Fracciones). La clasificación del error "
        "es interna: el niño no ve el código, solo la retroalimentación.",
    ]
    for note in notes:
        for line in wrap(d, note, font(28), W - PAD * 2):
            d.text((PAD, y), line, font=font(28), fill=MUTED)
            y += 40
        y += 16

    out = DIR / "lamina-5-tipos-de-error.png"
    page.save(out, optimize=True)
    print(out, page.size)


if __name__ == "__main__":
    main()
