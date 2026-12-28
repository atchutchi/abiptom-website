"use client";

import { useState, useTransition } from "react";
import { Button } from "@/core/components/ui/button";
import {
  transitionInvoice,
  deleteInvoicePermanently,
  reversePaidInvoice,
} from "@/core/lib/invoices/actions";
import { InvoiceReversal } from "./InvoiceReversal";
import { useRouter } from "next/navigation";
import { sendInvoiceEmail } from "@/core/lib/email/actions";
import type { InvoiceState } from "@/core/lib/db/schema";
import { FileDown, Mail, CheckCircle, XCircle, Trash2 } from "lucide-react-core";

interface Props {
  invoiceId: string;
  estado: InvoiceState;
  canProforma: boolean;
  canDefinitiva: boolean;
  canAnular: boolean;
  canDelete: boolean;
  hasPayments: boolean;
  invoiceLabel: string;
  reversal?: { payments: string[]; snapshot: string };
  reversed?: boolean;
  pdfUrl: string;
  clientEmail?: string;
}

export default function InvoiceActions({
  invoiceId,
  estado,
  canProforma,
  canDefinitiva,
  canAnular,
  canDelete,
  hasPayments,
  invoiceLabel,
  reversal,
  reversed,
  pdfUrl,
  clientEmail,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);

  function transition(to: InvoiceState, tipo?: "proforma" | "definitiva") {
    setError(null);
    startTransition(async () => {
      const res = await transitionInvoice(invoiceId, to, tipo);
      if (res?.error) setError(res.error);
      else router.refresh();
    });
  }

  function handleEmail() {
    setError(null);
    startTransition(async () => {
      const res = await sendInvoiceEmail(invoiceId);
      if (res?.error) setError(res.error);
      else {
        setEmailSent(true);
        router.refresh();
      }
    });
  }

  function handleDelete() {
    if (pending || hasPayments || !canDelete) return;
    if (!confirm(`Eliminar definitivamente ${invoiceLabel}?\n\nA factura e as suas linhas serão apagadas. Esta acção é irreversível e ficará registada na auditoria. O número não será reutilizado.`)) return;
    setError(null);
    startTransition(async () => {
      try {
        const res = await deleteInvoicePermanently(invoiceId, true);
        if (res.error) setError(res.error);
        else {
          router.push("/admin/invoices");
          router.refresh();
        }
      } catch {
        setError("Não foi possível confirmar a eliminação. Actualiza a página antes de tentar novamente.");
      }
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {/* PDF */}
        <Button variant="outline" asChild>
          <a href={pdfUrl}>
            <FileDown className="size-4" />
            Ver PDF
          </a>
        </Button>

        {/* Email */}
        {(estado === "proforma" || estado === "definitiva") && clientEmail && (
          <Button variant="outline" onClick={handleEmail} disabled={pending || emailSent}>
            <Mail className="size-4" />
            {emailSent ? "Enviado!" : "Enviar por email"}
          </Button>
        )}

        {/* Transitions */}
        {canProforma && (
          <Button
            variant="secondary"
            onClick={() => transition("proforma", "proforma")}
            disabled={pending}
          >
            Emitir como Proforma
          </Button>
        )}

        {canDefinitiva && (
          <Button onClick={() => transition("definitiva", "definitiva")} disabled={pending}>
            <CheckCircle className="size-4" />
            Emitir como Definitiva
          </Button>
        )}

        {canAnular && !hasPayments && estado !== "rascunho" && (
          <Button
            variant="destructive"
            onClick={() => transition("anulada")}
            disabled={pending}
          >
            <XCircle className="size-4" />
            Anular
          </Button>
        )}

        {reversal && !reversed && (
          <InvoiceReversal key={reversal.snapshot} label={invoiceLabel} {...reversal}
            onReverse={async request => {
              const result = await reversePaidInvoice(invoiceId, request);
              if ("success" in result) router.refresh();
              return result;
            }} />
        )}
        {canDelete && !reversal && !reversed && (
          <Button variant="destructive" onClick={handleDelete} disabled={pending || hasPayments}
            aria-describedby={hasPayments ? "invoice-delete-blocked" : undefined}>
            <Trash2 className="size-4" />
            {pending ? "A processar..." : "Eliminar factura"}
          </Button>
        )}
      </div>

      {reversed && (
        <p role="status" className="text-sm text-muted-foreground">
          Factura anulada e pagamentos estornados. Os valores ficam no histórico e estão excluídos dos totais.
        </p>
      )}
      {canDelete && hasPayments && !reversal && !reversed && (
        <p id="invoice-delete-blocked" className="text-sm text-muted-foreground">
          A eliminação está bloqueada porque esta factura tem pagamentos registados.
        </p>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}
