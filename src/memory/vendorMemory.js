import fs from "fs";
import path from "path";
const DATA_DIR = path.resolve(process.cwd(), "data");
const MEM_FILE = path.join(DATA_DIR, "memory.json");
function ensure() {
    if (!fs.existsSync(DATA_DIR))
        fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(MEM_FILE))
        fs.writeFileSync(MEM_FILE, JSON.stringify({}));
}
async function readAll() {
    ensure();
    const raw = fs.readFileSync(MEM_FILE, 'utf8');
    return JSON.parse(raw || '{}');
}
async function writeAll(obj) {
    ensure();
    fs.writeFileSync(MEM_FILE, JSON.stringify(obj, null, 2));
}
export async function getVendorMemory(vendor) {
    const all = await readAll();
    if (vendor)
        return all[vendor] || [];
    return all;
}
export async function saveVendorMemory(vendor, key, value) {
    const all = await readAll();
    all[vendor] = all[vendor] || [];
    // avoid duplicates for same key
    const existing = all[vendor].find((m) => m.key === key);
    if (existing) {
        existing.value = value;
        existing.confidence = 1;
    }
    else {
        all[vendor].push({ key, value, confidence: 1 });
    }
    await writeAll(all);
    return { ok: true };
}
export async function resetMemory() {
    await writeAll({});
}
//# sourceMappingURL=vendorMemory.js.map