import type { InvoiceState } from "@/core/lib/db/schema";

export const ALLOWED_TRANSITIONS: Record<InvoiceState, InvoiceState[]> = {
  rascunho: ["proforma", "definitiva", "anulada"],
  proforma: ["definitiva", "anulada"],
  // Only payment registration and the audited CA reversal may change paid states.
  definitiva: ["anulada"],
  paga_parcial: [],
  paga: [],
  anulada: [],
};

export function canTransition(from: InvoiceState, to: InvoiceState): boolean {
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
}
