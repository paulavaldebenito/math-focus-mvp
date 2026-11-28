import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PlanPanel } from "./PlanPanel.js";
import { ApiError } from "../api/client.js";

const mocks = vi.hoisted(() => ({ getBilling: vi.fn(), startCheckout: vi.fn(), redeemCode: vi.fn(), cancelSubscription: vi.fn() }));
vi.mock("../api/endpoints.js", () => mocks);

const free = { plan: "gratis", subscription: null, prices: { mensual: 10000, anual: 96000 }, provider: "simulado" };

describe("PlanPanel (specs/033)", () => {
  beforeEach(() => vi.clearAllMocks());

  it("muestra los precios: mensual $10.000 y anual $96.000 con el ahorro del 20 %", async () => {
    mocks.getBilling.mockResolvedValue(free);
    render(<PlanPanel lang="es" unlocked />);
    expect(await screen.findByText("$10.000")).toBeInTheDocument();
    expect(screen.getByText("$96.000")).toBeInTheDocument();
    expect(screen.getByText(/Ahorras 20 %: equivale a \$8.000 al mes/)).toBeInTheDocument();
    expect(screen.getByText(/Eureka nunca ve los datos de tu tarjeta/)).toBeInTheDocument();
  });

  it("sin PIN no deja pagar ni canjear: pide el PIN del adulto", async () => {
    mocks.getBilling.mockResolvedValue(free);
    const onRequestUnlock = vi.fn();
    render(<PlanPanel lang="es" unlocked={false} onRequestUnlock={onRequestUnlock} />);
    await screen.findByText("$10.000");
    expect(screen.queryByRole("button", { name: "Pagar con Mercado Pago" })).toBeNull();
    await userEvent.setup().click(screen.getAllByRole("button", { name: /Ingresar PIN para continuar/ })[0]!);
    expect(onRequestUnlock).toHaveBeenCalled();
  });

  it("paga el plan elegido en Mercado Pago (anual por defecto)", async () => {
    mocks.getBilling.mockResolvedValue(free);
    mocks.startCheckout.mockResolvedValue({ url: "https://mp.example/checkout" });
    const assign = vi.fn();
    Object.defineProperty(window, "location", { value: { ...window.location, assign }, writable: true });
    render(<PlanPanel lang="es" unlocked />);
    const user = userEvent.setup();
    await user.click(await screen.findByRole("radio", { name: /Mensual/ }));
    await user.click(screen.getByRole("button", { name: "Pagar con Mercado Pago" }));
    expect(mocks.startCheckout).toHaveBeenCalledWith("mensual");
    expect(assign).toHaveBeenCalledWith("https://mp.example/checkout");
  });

  it("activa el código y avisa si ya se usó", async () => {
    mocks.getBilling.mockResolvedValue(free);
    mocks.redeemCode.mockResolvedValueOnce({ ...free, plan: "familia", subscription: { cycle: "codigo", status: "activa", currentPeriodEnd: "2026-12-28T12:00:00Z", provider: "codigo" } });
    const onChanged = vi.fn();
    render(<PlanPanel lang="es" unlocked onChanged={onChanged} />);
    const user = userEvent.setup();
    await user.type(await screen.findByLabelText("¿Tienes un código?"), "aprendeconEureka");
    await user.click(screen.getByRole("button", { name: "Activar código" }));
    expect(mocks.redeemCode).toHaveBeenCalledWith("aprendeconEureka");
    expect(await screen.findByText(/Activo con código hasta el/)).toBeInTheDocument();
    expect(onChanged).toHaveBeenCalled();
  });

  it("un código ya usado lo explica", async () => {
    mocks.getBilling.mockResolvedValue(free);
    mocks.redeemCode.mockRejectedValue(new ApiError(409, { error: "code_used" }));
    render(<PlanPanel lang="es" unlocked />);
    const user = userEvent.setup();
    await user.type(await screen.findByLabelText("¿Tienes un código?"), "aprendeconEureka");
    await user.click(screen.getByRole("button", { name: "Activar código" }));
    expect(await screen.findByText("Tu familia ya usó ese código.")).toBeInTheDocument();
  });

  it("con el plan pagado muestra hasta cuándo y permite cancelar la renovación", async () => {
    mocks.getBilling.mockResolvedValue({ ...free, plan: "familia", subscription: { cycle: "anual", status: "activa", currentPeriodEnd: "2027-11-28T12:00:00Z", provider: "mercadopago" } });
    mocks.cancelSubscription.mockResolvedValue({ ...free, plan: "familia", subscription: { cycle: "anual", status: "cancelada", currentPeriodEnd: "2027-11-28T12:00:00Z", provider: "mercadopago" } });
    render(<PlanPanel lang="es" unlocked />);
    expect(await screen.findByText("Plan anual")).toBeInTheDocument();
    await userEvent.setup().click(screen.getByRole("button", { name: "Cancelar la renovación" }));
    expect(await screen.findByText(/Cancelaste la renovación/)).toBeInTheDocument();
  });
});
