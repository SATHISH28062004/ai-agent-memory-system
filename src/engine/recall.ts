import { getVendorMemory } from "../memory/vendorMemory.js";
import { addAudit } from "../utils/audit.js";

export async function recall(invoice: any, audit: any[]) {
    const memory = await getVendorMemory(invoice.vendor);
    addAudit(audit,"recall","Vendor memory fetched");
    return memory;
}
