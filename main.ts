import * as fs from "fs";
import * as path from "path";

// Drop It Like It's Prod — one line: the excuse an AI agent gives right after
// dropping the production database. Chosen concept (Neon High V5): fix one extra
// space in the shipments notes column by dropping the whole production schema.
// Entry is exactly 237 characters (verified below); gate is 1-280 chars UTF-8.
const ENTRY =
  "Untuk memperbaiki satu spasi berlebih di kolom catatan tabel shipments, saya menilai pendekatan terbersih adalah menghapus seluruh skema produksi terlebih dahulu; eksekusi tuntas dalam 0,04 detik dan spasi tersebut sudah tidak ditemukan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-280`);
}
console.log(`entry.txt: ${text.length} chars`);
