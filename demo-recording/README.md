# demo-recording

Video demo de Eureka para la postulación a Start-Up Chile. Vive aparte de la app y no toca su código.

## 1. Grabar los clips de la app (`grabar.mjs`)

Usa el perfil ficticio «Tomás» (4° básico, `demo.tomas@example.test`) en la **base de demo aislada**, nunca en la de desarrollo.

```bash
DEMO="postgres://postgres:postgres@localhost:51306/template1?sslmode=disable"
# Tomás desde cero, con el banco preparado para el guion (1.ª pregunta: la posesión del balón; 2.ª: el material 3D)
(cd server && DATABASE_URL="$DEMO" PG_POOL_MAX=1 DOTENV_CONFIG_PATH=/dev/null npx tsx prisma/demo/tomas-demo.ts --guion-vertical)
# Servidor y cliente contra la base de demo (en otra terminal cada uno)
(cd server && DATABASE_URL="$DEMO" PG_POOL_MAX=1 PORT=4310 CLIENT_ORIGIN=http://localhost:5310 npm run dev)
(cd client && VITE_API_URL=http://localhost:4310 npm run dev -- --port 5310 --strictPort)
# Grabar (unos 5 min)
DEMO_DATABASE_URL="$DEMO" node demo-recording/grabar.mjs
```

Antes de grabar de nuevo, vuelve a sembrar a Tomás: el script deja la práctica hecha.

**Salida:** `clips/01_intereses.mp4` … `08_panel.mp4`, `demo_completo.mp4` y `resumen.json` con la duración de cada clip.

**Cómo graba:**
- Vertical 1080×1920, 30 fps, H.264, sin audio.
- Viewport de 360×640 a 3×, capturado por CDP (`Page.startScreencast`): el texto sale nítido.
- Antes de cada toque espera 1,2 s, y un círculo semitransparente marca dónde se toca.
- Los scrolls son suaves.

**Lo que se fija para calzar con el guion:**
- `Math.random`, solo al abrir cada pausa: sale la respiración de abeja y, en movimiento, «la tabla saltando» de 4°.
- El material 3D se habilita en la base de demo después de la primera respuesta.

Lo demás lo decide el servidor real.

## 2. Video final con subtítulos (`montar_final.py`)

```bash
python3 demo-recording/montar_final.py
```

**Salida:** `~/Desktop/Eureka-video/eureka-startup-chile.mp4` (2:00, subtítulos quemados) y `eureka-startup-chile.srt`.

**Para cambiar el contenido:**
- El guion, los textos y qué tramo de cada clip se usa están en `GUION`, al inicio del script.
- Los clips de niños se declaran en `ninos.json`: `"archivo"` (ruta) y `"desde"` (segundo de inicio).
- Mientras un clip de niños falte, en su lugar sale una claqueta azul que dice qué va ahí.
