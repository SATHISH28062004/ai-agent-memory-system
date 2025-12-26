import { processInvoice } from "./index.js";
import { saveVendorMemory, resetMemory } from "./memory/vendorMemory.js";
import fs from "fs";
(async () => {
    const invoice1 = JSON.parse(fs.readFileSync("./invoices/invoice1.json", "utf8"));
    // ensure fresh state for demo: remove any existing vendor memory for this vendor
    await resetMemory();
    console.log("Running Invoice 1...");
    console.log(await processInvoice(invoice1));
    // simulate a human correction: save a vendor memory entry so future invoices auto-fill
    await saveVendorMemory(invoice1.vendor, "serviceDate", "2025-12-24");
    console.log("\nHuman correction assumed... memory saved\n");
    const invoice2 = JSON.parse(fs.readFileSync("./invoices/invoice2.json", "utf8"));
    console.log("Running Invoice 2...");
    console.log(await processInvoice(invoice2));
})();
//# sourceMappingURL=demo-runner.js.map