import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getCurrentUser: vi.fn(), transaction: vi.fn(), lock: vi.fn(), payment: vi.fn(),
  items: vi.fn(), remove: vi.fn(), audit: vi.fn(), revalidate: vi.fn(),
}));
vi.mock("@/core/lib/auth/actions", () => ({ getCurrentUser: mocks.getCurrentUser }));
vi.mock("@/core/lib/db", () => ({ dbAdmin: { transaction: mocks.transaction } }));
vi.mock("@/core/lib/db/audit", () => ({ insertAuditLog: mocks.audit }));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidate }));

import { deleteInvoicePermanently, deleteInvoiceDraft } from "@/core/lib/invoices/actions";

const invoice = {
  id: "11111111-1111-4111-8111-111111111111", numero: 123, tipo: "definitiva",
  estado: "definitiva", total: "1000", moeda: "XOF",
};
const actor = { id: "22222222-2222-4222-8222-222222222222", role: "ca", activo: true };
const items = [{ id: "item-1", invoiceId: invoice.id, descricao: "Serviço", total: "1000" }];
const tx = {
  select: () => ({ from: () => ({ where: () => ({ limit: () => ({ for: mocks.lock }) }) }) }),
  query: { invoicePayments: { findFirst: mocks.payment }, invoiceItems: { findMany: mocks.items } },
  delete: () => ({ where: mocks.remove }),
};

beforeEach(() => {
  vi.resetAllMocks();
  mocks.getCurrentUser.mockResolvedValue({ user: { id: "auth-user" }, dbUser: actor });
  mocks.transaction.mockImplementation(async run => run(tx));
  mocks.lock.mockResolvedValue([invoice]);
  mocks.payment.mockResolvedValue(undefined);
  mocks.items.mockResolvedValue(items);
});

describe("eliminação definitiva de facturas", () => {
  it.each(["dg", "coord", "staff"])("recusa %s antes de aceder à base de dados", async role => {
    mocks.getCurrentUser.mockResolvedValue({ user: { id: "auth-user" }, dbUser: { ...actor, role } });
    expect(await deleteInvoicePermanently(invoice.id, true)).toEqual({ error: "Sem permissão" });
    expect(mocks.transaction).not.toHaveBeenCalled();
  });

  it.each([
    { user: null, dbUser: actor },
    { user: { id: "auth-user" }, dbUser: null },
    { user: { id: "auth-user" }, dbUser: { ...actor, activo: false } },
  ])("recusa uma sessão ausente ou inactiva", async session => {
    mocks.getCurrentUser.mockResolvedValue(session);
    expect(await deleteInvoicePermanently(invoice.id, true)).toEqual({ error: "Não autenticado" });
    expect(mocks.transaction).not.toHaveBeenCalled();
  });

  it("exige confirmação explícita e um identificador válido", async () => {
    expect(await deleteInvoicePermanently(invoice.id)).toHaveProperty("error");
    expect(await deleteInvoicePermanently(invoice.id, "true" as unknown as boolean)).toHaveProperty("error");
    expect(await deleteInvoicePermanently("id-inválido", true)).toHaveProperty("error");
    expect(mocks.transaction).not.toHaveBeenCalled();
  });

  it("bloqueia qualquer pagamento associado, mesmo de valor zero", async () => {
    mocks.payment.mockResolvedValue({ id: "payment-1", valor: "0" });
    expect(await deleteInvoicePermanently(invoice.id, true)).toEqual({
      error: "Não é possível eliminar uma factura com pagamentos registados.",
    });
    expect(mocks.remove).not.toHaveBeenCalled();
    expect(mocks.audit).not.toHaveBeenCalled();
    expect(mocks.revalidate).not.toHaveBeenCalled();
  });

  it.each(["paga", "paga_parcial"])("preserva uma factura %s mesmo se faltarem os registos de pagamento", async estado => {
    mocks.lock.mockResolvedValue([{ ...invoice, estado }]);
    expect(await deleteInvoicePermanently(invoice.id, true)).toHaveProperty("error");
    expect(mocks.remove).not.toHaveBeenCalled();
  });

  it("devolve erro para uma factura já eliminada sem criar auditoria falsa", async () => {
    mocks.lock.mockResolvedValue([]);
    expect(await deleteInvoicePermanently(invoice.id, true)).toEqual({ error: "Factura não encontrada" });
    expect(mocks.remove).not.toHaveBeenCalled();
    expect(mocks.audit).not.toHaveBeenCalled();
  });

  it("elimina uma definitiva sem pagamentos e guarda a factura e as linhas na mesma transacção", async () => {
    expect(await deleteInvoicePermanently(invoice.id, true)).toEqual({ success: true });
    expect(mocks.lock).toHaveBeenCalledWith("update");
    expect(mocks.remove).toHaveBeenCalledOnce();
    expect(mocks.audit).toHaveBeenCalledWith(expect.objectContaining({
      userId: actor.id, acao: "eliminar_factura", entidade: "invoices", entidadeId: invoice.id,
      dadosAntes: { ...invoice, items }, dadosDepois: { eliminada: true, numeroReservado: 123 },
    }), tx);
    expect(mocks.revalidate).toHaveBeenCalledWith("/admin/invoices");
    expect(mocks.revalidate).toHaveBeenCalledWith(`/admin/invoices/${invoice.id}`);
    expect(mocks.revalidate).toHaveBeenCalledWith("/admin/reports");
  });

  it("faz falhar a transacção se não for possível gravar a auditoria", async () => {
    mocks.audit.mockRejectedValue(new Error("audit unavailable"));
    let transactionRejected = false;
    mocks.transaction.mockImplementation(async run => {
      try { return await run(tx); }
      catch (error) { transactionRejected = true; throw error; }
    });
    expect(await deleteInvoicePermanently(invoice.id, true)).toHaveProperty("error");
    expect(transactionRejected).toBe(true);
    expect(mocks.revalidate).not.toHaveBeenCalled();
  });

  it("não permite contornar a regra CA através da acção antiga de rascunhos", async () => {
    mocks.getCurrentUser.mockResolvedValue({ user: { id: "auth-user" }, dbUser: { ...actor, role: "dg" } });
    expect(await deleteInvoiceDraft(invoice.id, true)).toEqual({ error: "Sem permissão" });
    expect(mocks.transaction).not.toHaveBeenCalled();
  });

  it("mantém a acção antiga limitada a rascunhos com confirmação", async () => {
    expect(await deleteInvoiceDraft(invoice.id)).toHaveProperty("error");
    expect(await deleteInvoiceDraft(invoice.id, true)).toHaveProperty("error");
    expect(mocks.remove).not.toHaveBeenCalled();
    mocks.lock.mockResolvedValue([{ ...invoice, numero: null, estado: "rascunho" }]);
    expect(await deleteInvoiceDraft(invoice.id, true)).toEqual({ success: true });
  });
});
