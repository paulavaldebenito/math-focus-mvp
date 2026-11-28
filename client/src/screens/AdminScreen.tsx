import { useEffect, useState } from "react";
import * as endpoints from "../api/endpoints.js";
import type { AdminMetrics } from "../api/endpoints.js";
import { apiHref } from "../api/client.js";

/**
 * «Panel Eureka» (specs/037): métricas de uso para la dueña del producto. Solo cuentas de ADMIN_EMAILS (el
 * servidor lo exige). Solo números agregados, sin nombres de niños. Herramienta interna: solo en español.
 */
const PERIODS = [7, 30, 90, 365] as const;
const MODES: Record<string, string> = {
  botones: "Botones",
  globos: "🎈 Globos",
  laberinto: "🧭 Laberinto",
  escalera: "🪜 Escalera",
  ruleta: "🎡 Ruleta",
};
const fmt = (n: number | null, suffix = "") => (n === null ? "—" : `${n.toLocaleString("es-CL")}${suffix}`);
const dayLabel = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("es-CL", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

export function AdminScreen({ onExit }: { onExit: () => void }) {
  const [days, setDays] = useState<number>(30);
  const [data, setData] = useState<AdminMetrics | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    setError(false);
    endpoints
      .getAdminMetrics(days)
      .then((m) => alive && setData(m))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [days]);

  const s = data?.summary;
  const cards: Array<[string, string, string?]> = s
    ? [
        ["Familias", fmt(s.families)],
        ["Niños registrados", fmt(s.children)],
        ["Terminaron el diagnóstico", fmt(s.diagnosticsDone)],
        ["Practicaron alguna vez", fmt(s.childrenPracticed)],
        ["Activos últimos 7 días", fmt(s.active7)],
        ["Activos últimos 30 días", fmt(s.active30)],
        ["Volvieron (2 días o más)", fmt(s.returned)],
        ["Sin practicar hace 5+ días", fmt(s.inactive), "Practicaron antes, pero llevan 5 días o más sin entrar."],
        ["Prácticas terminadas", fmt(s.practices)],
        ["Respuestas", fmt(s.answers)],
        ["Aciertos", fmt(s.accuracy, "%")],
        ["Días de práctica por niño", fmt(s.avgPracticeDays), "Promedio entre los que practicaron."],
      ]
    : [];
  const maxActive = Math.max(1, ...(data?.daily ?? []).map((d) => d.activeChildren));

  return (
    <main className="screen admin-screen">
      <div className="admin-head">
        <h1>📊 Panel Eureka</h1>
        <button className="btn-secondary" type="button" onClick={onExit}>
          Volver
        </button>
      </div>
      <p className="hint-text">
        Solo números agregados, sin nombres de niños. No cuentan las cuentas de prueba ni la tuya.
        {data && ` Datos al ${dayLabel(data.today)} (hora de Chile).`}
      </p>

      {error && <p className="error-text">No se pudieron cargar las métricas. Intenta de nuevo en un momento.</p>}
      {!data && !error && <p aria-busy="true">Cargando…</p>}

      {s && (
        <>
          <section className="admin-cards" aria-label="Resumen">
            {cards.map(([label, value, note]) => (
              <div className="admin-card" key={label} title={note}>
                <span className="admin-card-value">{value}</span>
                <span className="admin-card-label">{label}</span>
              </div>
            ))}
          </section>

          <section className="admin-section">
            <h2>Uso por código</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Familias</th>
                    <th>Niños</th>
                    <th>Practicaron</th>
                    <th>Activos 7 días</th>
                    <th>Prácticas</th>
                    <th>Última práctica</th>
                  </tr>
                </thead>
                <tbody>
                  {data.codes.map((c) => (
                    <tr key={c.code ?? "-"}>
                      <td>{c.code ?? "Sin código"}</td>
                      <td>{fmt(c.families)}</td>
                      <td>{fmt(c.children)}</td>
                      <td>{fmt(c.practicing)}</td>
                      <td>{fmt(c.active7)}</td>
                      <td>{fmt(c.practices)}</td>
                      <td>{c.lastPractice ? dayLabel(c.lastPractice) : "—"}</td>
                    </tr>
                  ))}
                  {data.codes.length === 0 && (
                    <tr>
                      <td colSpan={7}>Todavía no hay familias.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="admin-section">
            <div className="admin-section-head">
              <h2>Día a día</h2>
              <div className="admin-periods" role="group" aria-label="Período">
                {PERIODS.map((p) => (
                  <button key={p} type="button" className={p === days ? "active" : undefined} aria-pressed={p === days} onClick={() => setDays(p)}>
                    {p === 365 ? "1 año" : `${p} días`}
                  </button>
                ))}
              </div>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Día</th>
                    <th>Niños activos</th>
                    <th>Prácticas</th>
                    <th>Respuestas</th>
                    <th>Aciertos</th>
                  </tr>
                </thead>
                <tbody>
                  {[...data.daily].reverse().map((d) => (
                    <tr key={d.day} className={d.activeChildren === 0 ? "admin-quiet" : undefined}>
                      <td>{dayLabel(d.day)}</td>
                      <td>
                        <span className="admin-bar" style={{ width: `${(d.activeChildren / maxActive) * 4}rem` }} aria-hidden="true" />
                        {fmt(d.activeChildren)}
                      </td>
                      <td>{fmt(d.practices)}</td>
                      <td>{fmt(d.answers)}</td>
                      <td>{fmt(d.accuracy, "%")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="admin-section">
            <h2>Formas de responder</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Forma</th>
                    <th>Respuestas</th>
                    <th>Aciertos</th>
                  </tr>
                </thead>
                <tbody>
                  {data.answerModes.map((m) => (
                    <tr key={m.mode}>
                      <td>{MODES[m.mode] ?? m.mode}</td>
                      <td>{fmt(m.answers)}</td>
                      <td>{fmt(m.accuracy, "%")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      <section className="admin-section">
        <h2>Descargar para Excel</h2>
        <p className="hint-text">Todo el historial, desde el primer día. Se abre directo en Excel o Google Sheets.</p>
        <div className="admin-downloads">
          <a className="btn-secondary" href={apiHref("/api/admin/export/diario.csv")} download>
            Uso diario
          </a>
          <a className="btn-secondary" href={apiHref("/api/admin/export/ninos.csv")} download>
            Por niño (sin nombres)
          </a>
          <a className="btn-secondary" href={apiHref("/api/admin/export/codigos.csv")} download>
            Por código
          </a>
        </div>
      </section>
    </main>
  );
}
