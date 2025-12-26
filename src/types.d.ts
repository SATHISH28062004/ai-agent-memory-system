export interface Invoice {
    vendor: string;
    invoiceNumber: string;
    fields: Record<string, string | number | null>;
}
export interface OutputFormat {
    normalizedInvoice: any;
    proposedCorrections: string[];
    requiresHumanReview: boolean;
    reasoning: string;
    confidenceScore: number;
    memoryUpdates: string[];
    auditTrail: {
        step: string;
        timestamp: string;
        details: string;
    }[];
}
//# sourceMappingURL=types.d.ts.map