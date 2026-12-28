-- Apply before deploying the new invoice queries. Never infer a reversal from
-- a historical cancellation: a payment may have actually been received.
BEGIN;
SET LOCAL lock_timeout = '5s';
ALTER TABLE public.invoices ADD COLUMN IF NOT EXISTS estornada_em timestamptz;
COMMIT;
