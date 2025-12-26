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
function readAll() {
    ensure();
    const raw = fs.readFileSync(MEM_FILE, 'utf8');
    return JSON.parse(raw || '{}');
}
function writeAll(obj) {
    ensure();
    fs.writeFileSync(MEM_FILE, JSON.stringify(obj, null, 2));
}
export async function saveCorrectionMemory(issue, correction) {
    const all = readAll();
    all._corrections = all._corrections || [];
    all._corrections.push({ issue, correction });
    writeAll(all);
}
export async function getCorrectionMemory(issue) {
    const all = readAll();
    return (all._corrections || []).filter((c) => c.issue === issue);
}
//# sourceMappingURL=correctionMemory.js.map