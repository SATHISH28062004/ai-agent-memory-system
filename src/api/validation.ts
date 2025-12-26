import { z } from "zod";

export const InvoiceSchema = z.object({
  vendor: z.string(),
  fields: z.record(z.union([z.string(), z.number(), z.null()])),
  invoiceNumber: z.string().optional()
});

export type Invoice = z.infer<typeof InvoiceSchema>;
