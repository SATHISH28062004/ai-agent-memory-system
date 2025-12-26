import fs from "fs";
import path from "path";

const DATA_DIR = path.resolve(process.cwd(), "data");
const MEM_FILE = path.join(DATA_DIR, "memory.json");

function ensure() {
  if(!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if(!fs.existsSync(MEM_FILE)) fs.writeFileSync(MEM_FILE, JSON.stringify({}));
}

async function readAll(){
  ensure();
  const raw = fs.readFileSync(MEM_FILE, 'utf8');
  return JSON.parse(raw || '{}');
}

async function writeAll(obj:any){
  ensure();
  fs.writeFileSync(MEM_FILE, JSON.stringify(obj, null, 2));
}

export async function getVendorMemory(vendor?: string) {
  const all = await readAll();
  if(vendor) return all[vendor] || [];
  return all;
}

export async function saveVendorMemory(vendor: string, key: string, value: string) {
  const all = await readAll();
  all[vendor] = all[vendor] || [];
  // avoid duplicates for same key
  const existing = all[vendor].find((m:any)=>m.key===key);
  if(existing){
    existing.value = value;
    existing.confidence = 1;
  } else {
    all[vendor].push({ key, value, confidence: 1 });
  }
  await writeAll(all);
  return { ok: true };
}

export async function resetMemory(){
  await writeAll({});
}
