import { getVendorMemory } from "../memory/vendorMemory.js";
import { addAudit } from "../utils/audit.js";
export async function recall(invoice, audit) {
    const memory = await getVendorMemory(invoice.vendor);
    addAudit(audit, "recall", "Vendor memory fetched");
    return memory;
}
//# sourceMappingURL=recall.js.map