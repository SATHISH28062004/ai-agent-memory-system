import { addAudit } from "../utils/audit.js";
export function applyMemory(invoice, memory, audit) {
    const corrections = [];
    memory.forEach(m => {
        if (m.key === "serviceDate" && (invoice.fields.serviceDate == null || invoice.fields.serviceDate === undefined)) {
            invoice.fields.serviceDate = m.value;
            corrections.push("serviceDate auto-filled from memory");
        }
    });
    addAudit(audit, "apply", "Memory applied to invoice");
    return { invoice, corrections };
}
//# sourceMappingURL=apply.js.map