import type { Invoice, InvoicePayment } from "@/core/lib/db/schema";

type Payment = Pick<InvoicePayment, "id" | "valor" | "data" | "moeda" | "taxaCambio">;
type Document = Pick<Invoice, "numero" | "estado" | "total" | "moeda" | "projectId">;

// Compare the values presented to the CA with the rows read under lock.
export function reversalSnapshot(invoice: Document, payments: Payment[]) {
  return JSON.stringify([
    invoice.numero, invoice.estado, Number(invoice.total), invoice.moeda, invoice.projectId,
    [...payments].sort((a, b) => a.id.localeCompare(b.id))
      .map(p => [p.id, p.data, Number(p.valor), p.moeda, Number(p.taxaCambio ?? 1)]),
  ]);
}

export type ReversalRequest = {
  motivo: string;
  semRecebimento: boolean;
  snapshot: string;
};
