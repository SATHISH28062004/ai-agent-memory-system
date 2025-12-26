import { z } from "zod";
export declare const InvoiceSchema: z.ZodObject<{
    vendor: z.ZodString;
    fields: z.ZodRecord<z.ZodString, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodNull]>>;
    invoiceNumber: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    vendor: string;
    fields: Record<string, string | number | null>;
    invoiceNumber?: string | undefined;
}, {
    vendor: string;
    fields: Record<string, string | number | null>;
    invoiceNumber?: string | undefined;
}>;
export type Invoice = z.infer<typeof InvoiceSchema>;
//# sourceMappingURL=validation.d.ts.map