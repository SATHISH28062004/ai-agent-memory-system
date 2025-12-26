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
export async function connectDB() {
    ensure();
    return {
        readAll: () => JSON.parse(fs.readFileSync(MEM_FILE, 'utf8') || '{}'),
        writeAll: (obj) => fs.writeFileSync(MEM_FILE, JSON.stringify(obj, null, 2))
    };
}
export async function initDB() {
    ensure();
    return connectDB();
}
//# sourceMappingURL=database.js.map