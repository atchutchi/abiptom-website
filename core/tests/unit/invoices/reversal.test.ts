import { beforeEach, describe, expect, it, vi } from "vitest";
import { reversalSnapshot } from "@/core/lib/invoices/reversal";
import { canTransition } from "@/core/lib/invoices/state";

const mocks = vi.hoisted(() => ({
  session: vi.fn(), transaction: vi.fn(), audit: vi.fn(), revalidate: vi.fn(),
  lock: vi.fn(), payments: vi.fn(), update: vi.fn(),
}));
vi.mock("@/core/lib/auth/actions", () => ({ getCurrentUser: mocks.session }));
vi.mock("@/core/lib/db", () => ({ dbAdmin: { transaction: mocks.transaction } }));
vi.mock("@/core/lib/db/audit", () => ({ insertAuditLog: mocks.audit }));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidate }));
import { reversePaidInvoice } from "@/core/lib/invoices/actions";

const invoice = {
  id: "11111111-1111-4111-8111-111111111111", numero: 987, estado: "paga" as const,
  moeda: "EUR" as const, total: "79.45", projectId: null,
};
const payment = { id: "test", valor: "79.45", moeda: "EUR" as const, data: "2026-12-12", taxaCambio: "655.957" };
const input = { motivo: "Erro de emissão", semRecebimento: true, snapshot: reversalSnapshot(invoice, [payment]) };
const actor = { id: "ca-test", activo: true, role: "ca" };
const tx = {
  select: () => ({ from: () => ({ where: () => ({
    limit: () => ({ for: mocks.lock }), for: mocks.payments,
  }) }) }),
  update: () => ({ set: (data: unknown) => ({ where: () => mocks.update(data) }) }),
};

beforeEach(() => {
  vi.resetAllMocks();
  mocks.session.mockResolvedValue({ user: {}, dbUser: actor });
  mocks.transaction.mockImplementation(run => run(tx));
  mocks.lock.mockResolvedValue([invoice]);
  mocks.payments.mockResolvedValue([payment]);
});

describe("estorno de factura emitida por engano", () => {
  it.each(["dg", "coord", "staff"])("nega o estorno ao perfil %s", async role => {
    mocks.session.mockResolvedValue({ user: {}, dbUser: { ...actor, role } });
    expect(await reversePaidInvoice(invoice.id, input)).toEqual({ error: "Sem permissão" });
    expect(mocks.transaction).not.toHaveBeenCalled();
  });
  it("recusa um CA inactivo", async () => {
    mocks.session.mockResolvedValue({ user: {}, dbUser: { ...actor, activo: false } });
    expect(await reversePaidInvoice(invoice.id, input)).toHaveProperty("error");
    expect(mocks.transaction).not.toHaveBeenCalled();
  });
  it("exige confirmação, motivo e identificador válido", async () => {
    for (const patch of [{ motivo: "     " }, { semRecebimento: false }, { snapshot: "" }]) {
      expect(await reversePaidInvoice(invoice.id, { ...input, ...patch })).toHaveProperty("error");
    }
    expect(await reversePaidInvoice("inválido", input)).toHaveProperty("error");
    expect(mocks.transaction).not.toHaveBeenCalled();
  });
  it.each(["paga", "paga_parcial"] as const)("exclui %s da anulação normal", estado => {
    expect(canTransition(estado, "anulada")).toBe(false);
  });
  it("recusa alterações posteriores à abertura da confirmação", async () => {
    mocks.payments.mockResolvedValue([{ ...payment, valor: "82.00" }]);
    expect(await reversePaidInvoice(invoice.id, input)).toHaveProperty("error");
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("mantém o histórico e regista motivo, pagamentos e autor na mesma transacção", async () => {
    expect(await reversePaidInvoice(invoice.id, input)).toEqual({ success: true });
    expect(mocks.update).toHaveBeenCalledWith(expect.objectContaining({ estado: "anulada", estornadaEm: expect.any(Date) }));
    expect(mocks.audit).toHaveBeenCalledWith(expect.objectContaining({
      userId: actor.id, entidadeId: invoice.id, dadosAntes: { ...invoice, payments: [payment] },
      dadosDepois: expect.objectContaining({ motivo: input.motivo, pagamentosEstornados: [payment.id] }),
    }), tx);
    expect(mocks.revalidate).toHaveBeenCalledWith("/admin/reports");
  });
  it("interrompe a operação se falhar a auditoria", async () => {
    mocks.audit.mockRejectedValue(new Error("audit"));
    expect(await reversePaidInvoice(invoice.id, input)).toHaveProperty("error");
    expect(mocks.revalidate).not.toHaveBeenCalled();
  });
});
