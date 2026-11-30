import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AdminScreen } from "./AdminScreen.js";

const mocks = vi.hoisted(() => ({ getAdminMetrics: vi.fn() }));
vi.mock("../api/endpoints.js", () => mocks);

const METRICS = {
  today: "2026-12-10",
  summary: { families: 4, children: 5, diagnosticsDone: 4, childrenPracticed: 3, active7: 2, active30: 3, returned: 2, inactive: 1, practices: 12, answers: 80, accuracy: 71, avgPracticeDays: 2.5 },
  daily: [
    { day: "2026-12-09", activeChildren: 0, practices: 0, answers: 0, accuracy: null },
    { day: "2026-12-10", activeChildren: 2, practices: 3, answers: 18, accuracy: 83 },
  ],
  codes: [{ code: "XIULING", families: 1, children: 2, practicing: 2, active7: 1, practices: 7, lastPractice: "2026-12-10" }],
  answerModes: [{ mode: "globos", answers: 30, accuracy: 77 }],
};

describe("Panel Eureka (specs/037)", () => {
  it("muestra resumen, uso por código, formas de responder y descargas; cambia el período", async () => {
    mocks.getAdminMetrics.mockResolvedValue(METRICS);
    render(<AdminScreen onExit={vi.fn()} />);
    expect(await screen.findByText("Volvieron (2 días o más)")).toBeInTheDocument();
    expect(screen.getByText("71%")).toBeInTheDocument();
    expect(screen.getByText("XIULING")).toBeInTheDocument();
    expect(screen.getByText("🎈 Globos")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Por niño (sin nombres)" })).toHaveAttribute("href", expect.stringContaining("/api/admin/export/ninos.csv"));
    expect(mocks.getAdminMetrics).toHaveBeenLastCalledWith(30);
    await userEvent.setup().click(screen.getByRole("button", { name: "1 año" }));
    expect(mocks.getAdminMetrics).toHaveBeenLastCalledWith(365);
  });

  it("si falla, lo dice sin romper la pantalla", async () => {
    mocks.getAdminMetrics.mockRejectedValue(new Error("403"));
    render(<AdminScreen onExit={vi.fn()} />);
    expect(await screen.findByText(/No se pudieron cargar las métricas/)).toBeInTheDocument();
  });
});
