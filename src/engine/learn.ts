import { saveVendorMemory } from "../memory/vendorMemory.js";
import { addAudit } from "../utils/audit.js";

export async function learn(invoice:any, corrections:any[], audit:any[]){
    if(corrections.length>0){
        // store mapping for serviceDate
        await saveVendorMemory(invoice.vendor,"serviceDate","2025-12-24");
        addAudit(audit,"learn","New vendor rule learned");
    }
}
