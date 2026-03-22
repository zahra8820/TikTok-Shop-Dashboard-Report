import * as XLSX from "xlsx";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Dynamic import for ESM - parsers are in TS, use a simple inline parse for verification
function parseLive(buf) {
  const wb = XLSX.read(buf, { type: "array" });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const raw = XLSX.utils.sheet_to_json(sheet, { header: 1 });
  const header = raw[1] || [];
  const rows = raw.slice(2);
  const getCol = (name) => {
    const i = header.findIndex((h) => String(h || "").toLowerCase().includes(name.toLowerCase()));
    return i;
  };
  const idx = { date: getCol("date"), gmv: getCol("gmv"), brand: getCol("brand") };
  if (idx.date < 0 || idx.gmv < 0) throw new Error("Missing columns");
  const sessions = rows.filter((r) => r && (r[idx.brand] || r[idx.date]));
  return { count: sessions.length, firstDate: rows[0]?.[idx.date], firstGmv: rows[0]?.[idx.gmv] };
}

function parseProduct(buf) {
  const wb = XLSX.read(buf, { type: "array" });
  const sheetName = wb.SheetNames.find((n) => n.toLowerCase().includes("product"));
  const sheet = wb.Sheets[sheetName || wb.SheetNames[0]];
  const raw = XLSX.utils.sheet_to_json(sheet, { header: 1 });
  const header = raw[0] || [];
  const getCol = (name) => header.findIndex((h) => String(h || "").toLowerCase().includes(name));
  const idx = getCol("live direct gmv");
  if (idx < 0) throw new Error("Missing LIVE direct GMV column");
  const rows = raw.slice(1).filter((r) => r && r[idx]);
  return { count: rows.length, sampleGmv: rows[0]?.[idx] };
}

const livePath = join(process.env.HOME || "", "Downloads", "nivea report .xlsx");
const prodPath = join(process.env.HOME || "", "Downloads", "nivea_id_ProductAnalysis_20260101_20260131.xlsx");

try {
  const liveBuf = readFileSync(livePath);
  const live = parseLive(liveBuf);
  console.log("Live report:", live);
} catch (e) {
  console.log("Live report error:", e.message);
}

try {
  const prodBuf = readFileSync(prodPath);
  const prod = parseProduct(prodBuf);
  console.log("Product report:", prod);
} catch (e) {
  console.log("Product report error:", e.message);
}
