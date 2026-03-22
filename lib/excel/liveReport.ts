import * as XLSX from "xlsx";
import type { WorkBook } from "xlsx";
import type { LiveSession } from "@/lib/types";

const EXCEL_EPOCH = new Date(1899, 11, 30);

function excelSerialToDate(serial: number): Date {
  const d = new Date(EXCEL_EPOCH);
  d.setDate(d.getDate() + Math.floor(serial));
  const frac = serial % 1;
  if (frac > 0) {
    d.setHours(Math.floor(frac * 24), Math.floor((frac * 24 % 1) * 60));
  }
  return d;
}

function parseDuration(val: unknown): number {
  if (val == null) return 0;
  const num = Number(val);
  if (!Number.isNaN(num)) return num;
  const str = String(val).trim();
  const hMatch = str.match(/(\d+)h/i);
  const mMatch = str.match(/(\d+)m/i);
  const h = hMatch ? parseInt(hMatch[1], 10) : 0;
  const m = mMatch ? parseInt(mMatch[1], 10) : 0;
  return h + m / 60;
}

function parsePercent(val: unknown): number {
  if (val == null || val === "") return 0;
  const str = String(val).replace(",", ".").replace(/%/g, "").trim();
  const num = parseFloat(str);
  if (Number.isNaN(num)) return 0;
  /* Store as 0-1 decimal. If input looks like 2.56 (from "2.56%") or 0.0256, normalize. */
  if (Math.abs(num) > 1 && Math.abs(num) <= 100) return num / 100;
  return num;
}

function parseNumber(val: unknown): number {
  if (val == null || val === "") return 0;
  const num = Number(String(val).replace(",", "."));
  return Number.isNaN(num) ? 0 : num;
}

function findColumnIndex(row: unknown[], names: string[]): number {
  for (const name of names) {
    const idx = row.findIndex(
      (c) => String(c || "").trim().toLowerCase() === name.toLowerCase()
    );
    if (idx >= 0) return idx;
  }
  return -1;
}

function getCell(row: unknown[], col: number): unknown {
  if (col < 0 || col >= row.length) return null;
  return row[col];
}

export function parseLiveWorkbook(workbook: WorkBook): LiveSession[] {
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  if (!sheet) return [];

  const range = (sheet as {["!ref"]?: string})["!ref"];
  if (!range) return [];

  const raw = XLSX.utils.sheet_to_json(sheet as XLSX.WorkSheet, { header: 1 }) as unknown[][];
  if (!Array.isArray(raw) || raw.length < 3) return [];

  const headerRow = raw[1] as unknown[];
  const col = (name: string | string[]) =>
    findColumnIndex(headerRow, Array.isArray(name) ? name : [name]);

  const idx = {
    brand: col(["brand name", "brandname"]),
    obs: col(["obs"]),
    duration: col(["duration"]),
    date: col(["date"]),
    totalViewers: col(["total viewers", "totalviewers"]),
    watchPv: col(["watch pv", "watchpv"]),
    avgDuration: col(["avg duration", "avgduration"]),
    commentRate: col(["comment rate", "commentrate"]),
    newFollowers: col(["new followers", "newfollowers"]),
    share: col(["share"]),
    createdOrders: col(["created orders", "createdorders"]),
    paidOrders: col(["paid orders", "paidorders"]),
    averagePrice: col(["average price", "averageprice"]),
    ctr: col(["ctr"]),
    co: col(["c_o", "c o", "co rate"]),
    ttr: col(["ttr"]),
    gmv: col(["gmv"]),
    gmvPerHour: col(["gmv per/hour", "gmv per hour", "gmvperhour"]),
    adsSpending: col(["ads spending", "adsspending", "ads"]),
    views: col(["views"]),
  };

  const sessions: LiveSession[] = [];

  for (let i = 2; i < raw.length; i++) {
    const row = raw[i] as unknown[];
    if (!Array.isArray(row)) continue;

    const dateVal = getCell(row, idx.date);
    if (dateVal == null && getCell(row, idx.brand) == null) continue;

    const serial = parseNumber(dateVal);
    const date = serial > 0 ? excelSerialToDate(serial) : new Date(0);

    sessions.push({
      brandName: String(getCell(row, idx.brand) ?? ""),
      obs: String(getCell(row, idx.obs) ?? ""),
      durationHours: parseDuration(getCell(row, idx.duration)),
      date,
      totalViewers: Math.max(0, parseNumber(getCell(row, idx.totalViewers))),
      watchPv: Math.max(0, parseNumber(getCell(row, idx.watchPv))),
      avgDuration: parseNumber(getCell(row, idx.avgDuration)),
      commentRate: parseNumber(getCell(row, idx.commentRate)),
      newFollowers: Math.max(0, parseNumber(getCell(row, idx.newFollowers))),
      share: Math.max(0, parseNumber(getCell(row, idx.share))),
      createdOrders: Math.max(0, parseNumber(getCell(row, idx.createdOrders))),
      paidOrders: Math.max(0, parseNumber(getCell(row, idx.paidOrders))),
      averagePrice: Math.max(0, parseNumber(getCell(row, idx.averagePrice))),
      ctr: parsePercent(getCell(row, idx.ctr)),
      coRate: parsePercent(getCell(row, idx.co)),
      ttr: parsePercent(getCell(row, idx.ttr)),
      gmv: Math.max(0, parseNumber(getCell(row, idx.gmv))),
      gmvPerHour: Math.max(0, parseNumber(getCell(row, idx.gmvPerHour))),
      adsSpending: Math.max(0, parseNumber(getCell(row, idx.adsSpending))),
      views: idx.views >= 0 ? parseNumber(getCell(row, idx.views)) : undefined,
      trafficGmv: undefined,
    });
  }

  return sessions;
}
