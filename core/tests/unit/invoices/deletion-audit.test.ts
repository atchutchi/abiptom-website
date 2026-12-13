import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ insert: vi.fn(), values: vi.fn() }));
vi.mock("@/core/lib/db/index", () => ({ dbAdmin: { insert: mocks.insert } }));

import { insertAuditLog } from "@/core/lib/db/audit";

beforeEach(() => {
  vi.resetAllMocks();
  mocks.insert.mockReturnValue({ values: mocks.values });
});

describe("auditoria transaccional", () => {
  it("usa a transacção fornecida e preserva os dados financeiros sem guardar segredos", async () => {
    const values = vi.fn();
    const executor = { insert: vi.fn().mockReturnValue({ values }) };
    await insertAuditLog({
      userId: "actor", acao: "eliminar_factura", entidade: "invoices", entidadeId: "invoice",
      dadosAntes: { numero: 123, total: "1000", items: [{ descricao: "Serviço", total: "1000" }], token: "secret" },
    }, executor as unknown as Parameters<typeof insertAuditLog>[1]);
    expect(mocks.insert).not.toHaveBeenCalled();
    expect(values).toHaveBeenCalledWith(expect.objectContaining({
      userId: "actor", entidadeId: "invoice", resultado: "success",
      dadosAntes: { numero: 123, total: "1000", items: [{ descricao: "Serviço", total: "1000" }] },
    }));
  });

  it("mantém compatibilidade com os restantes registos de auditoria", async () => {
    await insertAuditLog({ acao: "create", entidade: "invoices" });
    expect(mocks.insert).toHaveBeenCalledOnce();
    expect(mocks.values).toHaveBeenCalledWith(expect.objectContaining({ acao: "create", dadosAntes: null }));
  });
});
