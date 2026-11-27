#!/usr/bin/env python3
"""Arma «El caso de Tomás» (120 s) a partir de las tomas de e2e/demo/video-tomas.spec.ts.
Reutiliza las piezas del montaje de specs/019 (fondo, marco del celular, títulos) y corta por las
marcas que deja cada toma. Resultado: ~/Desktop/Eureka-video/eureka-caso-tomas.mp4 (1920×1080).

    python3 specs/026-video-mvp/montar.py

Para cambiar un título, un texto o la duración de un corte, se edita CUTS y se vuelve a montar.
La duración total se ajusta sola a DURACION estirando o encogiendo un poco la velocidad.
"""
import importlib.util
import json
import os
import tempfile

from PIL import ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("base", os.path.join(HERE, "..", "019-video-colegios", "montar.py"))
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)

OUT = os.path.join(base.OUT_DIR, "eureka-caso-tomas.mp4")
DURACION = 120.0
TITULO, CIERRE, REGLAS = 3.5, 5.0, 9.0
base.TAKES = {"tomas": "omás-1-*-celular-hd", "familia": "omás-2-*-celular-hd"}

# (toma, marca de inicio, desfase, duración en la toma o «hasta:marca», velocidad, quién, título, texto)
CUTS = [
    ("tomas", "intereses", 0.0, 4.5, 1.0, "TOMÁS · 4° BÁSICO", "Elige lo que le gusta",
     "Fútbol y dinosaurios: sus problemas van a hablar de eso."),
    ("tomas", "animo", 0.0, "hasta:oferta_pausa", 1.2, "TOMÁS", "Cuenta cómo llega",
     "Su ánimo y su confianza con las matemáticas, con caritas. Nunca es un diagnóstico."),
    ("tomas", "oferta_pausa", 0.0, 10.0, 1.0, "TOMÁS", "Respira antes de empezar",
     "Una pausa guiada para llegar con calma y concentrarse."),
    ("tomas", "p1", 0.0, "hasta:p1_fin", 1.15, "SE EQUIVOCA", "Eureka entiende su error",
     "Cada alternativa incorrecta es un error típico: la ayuda apunta justo a ese error y marca el paso donde se desvió."),
    ("tomas", "p2_respuesta", -0.6, "hasta:p2_fin", 1.1, "EL MOTOR DECIDE", "Una regla explícita, no una caja negra",
     "Dos errores conceptuales seguidos: baja un nivel para afirmar la idea. Regla TWO_CONCEPTUAL_ERRORS."),
    ("tomas", "oferta_movimiento", 0.0, 9.5, 1.0, "TOMÁS", "Pausa de movimiento",
     "A mitad de la práctica, un desafío matemático para el cuerpo."),
    ("tomas", "find_step", 0.0, "hasta:find_step_fin", 1.25, "FEEDBACK QUE ENSEÑA", "Encuentra el paso equivocado",
     "Ahora él revisa el desarrollo de un amigo y encuentra dónde se equivocó."),
    ("tomas", "sube", -3.0, "hasta:terminada", 1.2, "EL MOTOR DECIDE", "Acierta con lo que le gusta y vuelve a subir",
     "Tres aciertos sin pistas: sube de nivel. Regla THREE_CORRECT_NO_HELP."),
    ("familia", "decisiones", -0.5, "hasta:decisiones_fin", 1.05, "LA FAMILIA", "Qué se ajustó y por qué",
     "Cada decisión del motor queda registrada con su regla y explicada en lenguaje simple."),
    ("familia", "temas", -0.3, "hasta:fin", 1.15, "LA FAMILIA", "Progreso por tema y confianza",
     "Cómo avanza en cada tema, cómo se ha sentido y un juego para la casa."),
]
REGLAS_DESPUES_DE = 8  # la tarjeta de reglas va antes de la familia

RULES = [
    ("se equivoca 3 veces seguidas", "ofrece una pausa", "FATIGUE_SIGNAL"),
    ("2 errores conceptuales seguidos", "baja un nivel", "TWO_CONCEPTUAL_ERRORS"),
    ("responde muy rápido y se equivoca", "sugiere revisar", "FAST_THEN_WRONG"),
    ("pistas en las 2 últimas preguntas", "explica de otra forma", "REPEATED_HINTS"),
    ("3 aciertos seguidos sin pistas", "sube un nivel", "THREE_CORRECT_NO_HELP"),
]


def title_card():
    im = base.background()
    d = ImageDraw.Draw(im)
    lg = base.logo(560)
    im.paste(lg, ((base.W - lg.width) // 2, 230), lg)
    y = 230 + lg.height + 70
    for text, fnt, color in [
        ("El caso de Tomás", base.font(base.TITLE_FONT, 78), base.NAVY),
        ("Un recorrido real: el error, la regla y el siguiente ejercicio", base.font(base.TEXT_FONT, 44), base.INK),
    ]:
        d.text(((base.W - d.textlength(text, font=fnt)) / 2, y), text, font=fnt, fill=color)
        y += 100
    return im


def rules_card():
    """Las 5 reglas tal como están en server/src/adaptive/adaptiveEngine.ts."""
    im = base.background()
    d = ImageDraw.Draw(im)
    d.text((160, 110), "EL MOTOR", font=base.font(base.TITLE_FONT, 34), fill=base.TEAL)
    d.text((160, 160), "5 reglas fijas, ordenadas y auditables", font=base.font(base.TITLE_FONT, 70), fill=base.NAVY)
    y = 300
    for cond, action, code in RULES:
        d.rounded_rectangle((160, y, 1760, y + 100), radius=26, fill=(255, 255, 255))
        d.text((200, y + 28), f"Si {cond}", font=base.font(base.TEXT_FONT, 38), fill=base.INK)
        d.text((840, y + 28), action, font=base.font(base.TITLE_FONT, 38), fill=base.NAVY)
        d.text((1330, y + 34), code, font=base.font(base.TEXT_FONT, 28), fill=base.TEAL)
        y += 122
    for line in [
        "Cada decisión se guarda con su regla, su motivo y el nivel antes y después.",
        "Ninguna decisión la toma una IA. Las variantes por interés están escritas y revisadas de antemano.",
    ]:
        d.text((160, y + 20), line, font=base.font(base.TEXT_FONT, 36), fill=base.INK)
        y += 56
    lg = base.logo(200)
    im.paste(lg, (base.W - lg.width - 60, 50), lg)
    return im


def end_card():
    im = base.background()
    d = ImageDraw.Draw(im)
    lg = base.logo(600)
    im.paste(lg, ((base.W - lg.width) // 2, 170), lg)
    y = 170 + lg.height + 60
    for text, fnt, color in [
        ("Personaliza con lo que le gusta, decide con reglas claras", base.font(base.TITLE_FONT, 50), base.NAVY),
        ("y le cuenta a la familia por qué.", base.font(base.TITLE_FONT, 50), base.NAVY),
        ("Matemáticas de 1° a 6° básico · Eureka Latam", base.font(base.TEXT_FONT, 38), base.INK),
    ]:
        d.text(((base.W - d.textlength(text, font=fnt)) / 2, y), text, font=fnt, fill=color)
        y += 74
    return im


def main():
    os.makedirs(base.OUT_DIR, exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="eureka-tomas-")
    marks = {take: json.load(open(os.path.join(base.take_dir(take), "marcas.json"))) for take in base.TAKES}

    # Duración de cada corte en la toma y ajuste global de velocidad para llegar a DURACION.
    plan = []
    for cut in CUTS:
        take, mark, off, dur, speed, *_ = cut
        start = marks[take][mark] + off
        if isinstance(dur, str):
            dur = marks[take][dur.split(":", 1)[1]] - start
        plan.append((start, dur, speed))
    clips = sum(d / s for _, d, s in plan)
    factor = clips / (DURACION - TITULO - CIERRE - REGLAS)
    print(f"Cortes: {clips:.1f} s → factor de velocidad {factor:.2f}")

    parts = []
    base.title_card = title_card
    title_card().save(f"{tmp}/titulo.png")
    base.still(f"{tmp}/titulo.png", TITULO, f"{tmp}/00.mp4")
    parts.append(f"{tmp}/00.mp4")
    t = TITULO
    for i, (cut, (start, dur, speed)) in enumerate(zip(CUTS, plan), start=1):
        take, _, _, _, _, who, title, text = cut
        if i == REGLAS_DESPUES_DE + 1:
            rules_card().save(f"{tmp}/reglas.png")
            base.still(f"{tmp}/reglas.png", REGLAS, f"{tmp}/{i:02d}a.mp4")
            parts.append(f"{tmp}/{i:02d}a.mp4")
            print(f"{t:5.1f}s  Reglas del motor ({REGLAS:.1f}s)")
            t += REGLAS
        speed *= factor
        out_len = dur / speed
        print(f"{t:5.1f}s  {title} ({out_len:.1f}s)")
        t += out_len
        card = base.phone_card(who, title, text, i - 1, len(CUTS))
        card.save(f"{tmp}/{i:02d}.png")
        x, y, w, h = base.PHONE_BOX
        fade = f"fade=in:st=0:d=0.3:color=0xFBF8F1,fade=out:st={out_len - 0.3:.2f}:d=0.3:color=0xFBF8F1"
        base.run(["-loop", "1", "-i", f"{tmp}/{i:02d}.png",
                  "-ss", f"{start:.2f}", "-t", f"{dur:.2f}", "-i", os.path.join(base.take_dir(take), "video.webm"),
                  "-filter_complex",
                  f"[1:v]setpts=(PTS-STARTPTS)/{speed},fps={base.FPS},scale={w}:{h}:flags=lanczos[v];"
                  f"[0:v][v]overlay={x}:{y}:shortest=1,format=yuv420p,{fade}",
                  "-t", f"{out_len:.2f}", "-r", str(base.FPS), "-pix_fmt", "yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
                  f"{tmp}/{i:02d}.mp4"])
        parts.append(f"{tmp}/{i:02d}.mp4")

    end_card().save(f"{tmp}/fin.png")
    base.still(f"{tmp}/fin.png", CIERRE, f"{tmp}/99.mp4")
    parts.append(f"{tmp}/99.mp4")
    print(f"{t:5.1f}s  Cierre ({CIERRE:.1f}s)")

    with open(f"{tmp}/lista.txt", "w") as f:
        f.writelines(f"file '{p}'\n" for p in parts)
    base.run(["-f", "concat", "-safe", "0", "-i", f"{tmp}/lista.txt", "-c", "copy", "-movflags", "+faststart", OUT])
    print(f"Listo: {OUT} (~{t + CIERRE:.0f} s)")


if __name__ == "__main__":
    main()
