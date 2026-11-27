// Grabador de escenas por CDP (Page.startScreencast). Chrome entrega un cuadro JPEG cada vez que la
// pantalla cambia, ya en píxeles del dispositivo (360×640 a 3× = 1080×1920), así que el texto sale
// nítido, a diferencia de recordVideo, que graba en píxeles CSS. Cada cuadro trae su marca de tiempo;
// al cerrar la escena se arma un MP4 a 30 fps constantes que respeta esos tiempos.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

export const FFMPEG = process.env.FFMPEG ?? join(process.env.HOME, ".cache/eureka-ffmpeg/node_modules/ffmpeg-static/ffmpeg");

export class SceneRecorder {
  constructor(page, outDir) {
    this.page = page;
    this.outDir = outDir;
    this.frames = null;
    this.durations = {};
  }

  async init() {
    this.cdp = await this.page.context().newCDPSession(this.page);
    this.cdp.on("Page.screencastFrame", async ({ data, metadata, sessionId }) => {
      if (this.frames) this.frames.push({ data, t: metadata.timestamp });
      await this.cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
    });
  }

  async start(name) {
    this.name = name;
    this.frames = [];
    this.t0 = Date.now() / 1000;
    await this.cdp.send("Page.startScreencast", { format: "jpeg", quality: 95, maxWidth: 1080, maxHeight: 1920, everyNthFrame: 1 });
    // Fuerza un primer cuadro aunque la pantalla esté quieta.
    await this.page.evaluate(() => document.body.style.setProperty("--rec-nudge", String(Math.random())));
  }

  /** Cierra la escena y escribe <outDir>/<name>.mp4. `discard` la descarta (p. ej. una toma sin estrella). */
  async stop({ discard = false } = {}) {
    await this.page.waitForTimeout(150);
    await this.cdp.send("Page.stopScreencast");
    const end = Date.now() / 1000;
    const frames = this.frames;
    this.frames = null;
    if (discard || frames.length === 0) return null;
    const dir = join(this.outDir, ".cuadros", this.name);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    const lines = ["ffconcat version 1.0"];
    frames.forEach((f, i) => {
      const file = `${String(i).padStart(5, "0")}.jpg`;
      writeFileSync(join(dir, file), Buffer.from(f.data, "base64"));
      const next = i + 1 < frames.length ? frames[i + 1].t : Math.max(end, f.t + 1 / 30);
      lines.push(`file '${file}'`, `duration ${Math.max(next - f.t, 0.001).toFixed(4)}`);
    });
    // ffconcat ignora la duración del último cuadro si no se repite.
    lines.push(`file '${String(frames.length - 1).padStart(5, "0")}.jpg'`);
    writeFileSync(join(dir, "lista.txt"), lines.join("\n"));
    const out = join(this.outDir, `${this.name}.mp4`);
    execFileSync(FFMPEG, [
      "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", join(dir, "lista.txt"),
      "-vf", "scale=1080:1920:flags=lanczos,fps=30,format=yuv420p",
      "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-r", "30", "-an", "-movflags", "+faststart", out,
    ]);
    const dur = end - frames[0].t;
    this.durations[this.name] = Math.round(dur * 10) / 10;
    console.log(`  ✓ ${this.name}.mp4 · ${this.durations[this.name]} s · ${frames.length} cuadros (${(frames.length / dur).toFixed(1)} fps de captura)`);
    rmSync(dir, { recursive: true, force: true });
    return out;
  }
}

/** Une los clips en orden en un solo MP4 (mismo códec y tamaño: sin recodificar). */
export function concatClips(clips, out, workDir) {
  const list = join(workDir, ".unir.txt");
  writeFileSync(list, clips.map((c) => `file '${c}'`).join("\n"));
  execFileSync(FFMPEG, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", "-movflags", "+faststart", out]);
  rmSync(list);
}
