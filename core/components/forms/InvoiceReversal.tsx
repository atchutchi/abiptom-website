"use client";

import { useState, useTransition } from "react";
import { Undo2 } from "lucide-react-core";
import { Button } from "@/core/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/core/components/ui/dialog";
import type { ReversalRequest } from "@/core/lib/invoices/reversal";

type Props = {
  label: string;
  payments: string[];
  snapshot: string;
  onReverse: (request: ReversalRequest) => Promise<{ error?: string; success?: boolean }>;
};

export function InvoiceReversal({ label, payments, snapshot, onReverse }: Props) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const ready = reason.trim().length >= 5 && confirmed && !pending;

  function changeOpen(next: boolean) {
    if (pending) return;
    setOpen(next);
    setConfirmed(false);
    setReason("");
    setError("");
  }

  function submit() {
    if (!ready) return;
    setError("");
    start(async () => {
      try {
        const result = await onReverse({ motivo: reason.trim(), semRecebimento: confirmed, snapshot });
        if (result.success) setOpen(false);
        else setError(result.error ?? "Não foi possível confirmar o estorno.");
      } catch {
        setError("Actualiza a página e verifica o estado da factura antes de tentar novamente.");
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger render={<Button variant="destructive" className="h-auto min-h-9 whitespace-normal py-2" />}>
        <Undo2 className="size-4 shrink-0" />
        Anular factura e estornar {payments.length === 1 ? "pagamento" : "pagamentos"}
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl leading-tight">Anular {label}?</DialogTitle>
          <DialogDescription>
            A factura sai da facturação e todos os pagamentos abaixo saem dos recebimentos.
            O histórico e o motivo ficam registados. Esta acção não transfere dinheiro.
          </DialogDescription>
        </DialogHeader>
        <ul className="space-y-1 rounded-lg border p-3 font-medium">
          {payments.map((payment, index) => <li key={index}>{payment}</li>)}
        </ul>
        <label className="grid gap-2 font-medium">
          Motivo do estorno
          <textarea value={reason} onChange={event => setReason(event.target.value)}
            placeholder="Ex. Factura criada em duplicado" required minLength={5} maxLength={500}
            className="w-full rounded-lg border p-3 font-normal" rows={2} disabled={pending} />
          <span className="text-xs font-normal text-muted-foreground">Mínimo de 5 caracteres.</span>
        </label>
        <label className="flex items-start gap-2">
          <input type="checkbox" className="mt-1 size-4 shrink-0" checked={confirmed} disabled={pending}
            onChange={event => setConfirmed(event.target.checked)} />
          Confirmo que a factura foi criada por engano e que não entrou dinheiro.
        </label>
        {error && <p role="alert" className="text-destructive">{error}</p>}
        <DialogFooter>
          <Button variant="outline" disabled={pending} onClick={() => changeOpen(false)}>Cancelar</Button>
          <Button variant="destructive" disabled={!ready} onClick={submit}>
            {pending ? "A estornar..." : "Confirmar anulação e estorno"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
