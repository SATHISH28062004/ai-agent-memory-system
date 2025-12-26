#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { processInvoice } from "./index.js";
import { saveVendorMemory, getVendorMemory } from "./memory/vendorMemory.js";
async function runProcess(filePath) {
    const full = path.resolve(filePath);
    if (!fs.existsSync(full)) {
        console.error("Invoice file not found:", full);
        process.exit(2);
    }
    const invoice = JSON.parse(fs.readFileSync(full, "utf8"));
    const result = await processInvoice(invoice);
    console.log(JSON.stringify(result, null, 2));
}
async function runHistory() {
    const mem = await getVendorMemory();
    console.log(JSON.stringify(mem, null, 2));
}
(async () => {
    const args = process.argv.slice(2);
    const cmd = args[0];
    if (cmd === 'process') {
        const file = args[1];
        if (!file) {
            console.error('Usage: npm run process -- <invoiceFile>');
            process.exit(1);
        }
        await runProcess(file);
    }
    else if (cmd === 'history') {
        await runHistory();
    }
    else {
        console.log('CLI commands: process <invoiceFile>, history');
    }
})();
//# sourceMappingURL=cli.js.map