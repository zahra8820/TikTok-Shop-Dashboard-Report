import type { LiveSession, ProductRow } from "@/lib/types";

export function aggregateSessions(sessions: LiveSession[]) {
  if (sessions.length === 0)
    return {
      totalGmv: 0,
      totalOrders: 0,
      totalItemsSold: 0,
      totalNewFollowers: 0,
      avgCtr: 0,
      avgTtr: 0,
      avgCoRate: 0,
      avgAov: 0,
    };

  const totalGmv = sessions.reduce((s, x) => s + x.gmv, 0);
  const totalOrders = sessions.reduce((s, x) => s + x.paidOrders, 0);
  const totalItemsSold = sessions.reduce((s, x) => s + x.paidOrders, 0);
  const totalNewFollowers = sessions.reduce((s, x) => s + x.newFollowers, 0);

  const sumCtr = sessions.reduce((s, x) => s + x.ctr, 0);
  const sumTtr = sessions.reduce((s, x) => s + x.ttr, 0);
  const sumCo = sessions.reduce((s, x) => s + x.coRate, 0);

  return {
    totalGmv,
    totalOrders,
    totalItemsSold,
    totalNewFollowers,
    avgCtr: sumCtr / sessions.length,
    avgTtr: sumTtr / sessions.length,
    avgCoRate: sumCo / sessions.length,
    avgAov: totalOrders > 0 ? totalGmv / totalOrders : 0,
  };
}

export function getTopSessions(
  sessions: LiveSession[],
  key: "gmv" | "paidOrders" | "newFollowers" | "ttr" | "ctr",
  n: number
): LiveSession[] {
  return [...sessions]
    .sort((a, b) => {
      const va = key === "gmv" ? a.gmv : key === "paidOrders" ? a.paidOrders : key === "newFollowers" ? a.newFollowers : key === "ttr" ? a.ttr : a.ctr;
      const vb = key === "gmv" ? b.gmv : key === "paidOrders" ? b.paidOrders : key === "newFollowers" ? b.newFollowers : key === "ttr" ? b.ttr : b.ctr;
      return vb - va;
    })
    .slice(0, n);
}

export function getBottomSessions(
  sessions: LiveSession[],
  key: "gmv" | "paidOrders" | "newFollowers" | "ttr" | "ctr",
  n: number
): LiveSession[] {
  return [...sessions]
    .sort((a, b) => {
      const va = key === "gmv" ? a.gmv : key === "paidOrders" ? a.paidOrders : key === "newFollowers" ? a.newFollowers : key === "ttr" ? a.ttr : a.ctr;
      const vb = key === "gmv" ? b.gmv : key === "paidOrders" ? b.paidOrders : key === "newFollowers" ? b.newFollowers : key === "ttr" ? b.ttr : b.ctr;
      return va - vb;
    })
    .slice(0, n);
}

export function getHighPotentialSessions(
  sessions: LiveSession[],
  n: number
): LiveSession[] {
  if (sessions.length === 0) return [];
  const medianGmv =
    [...sessions]
      .sort((a, b) => a.gmv - b.gmv)
      [Math.floor(sessions.length / 2)]?.gmv ?? 0;
  const medianViewers =
    [...sessions]
      .sort((a, b) => a.totalViewers - b.totalViewers)
      [Math.floor(sessions.length / 2)]?.totalViewers ?? 0;

  return [...sessions]
    .filter((s) => s.totalViewers >= medianViewers * 0.8 && s.gmv < medianGmv * 1.2)
    .sort((a, b) => b.totalViewers - a.totalViewers)
    .slice(0, n);
}

export function aggregateByPeriod(
  sessions: LiveSession[],
  period: "day" | "week" | "month"
): { label: string; gmv: number; orders: number; followers: number }[] {
  const byKey = new Map<string, { gmv: number; orders: number; followers: number }>();

  for (const s of sessions) {
    let key: string;
    const d = s.date;
    if (period === "day") {
      key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    } else if (period === "week") {
      const start = new Date(d);
      start.setDate(d.getDate() - d.getDay());
      const wk = Math.ceil(start.getDate() / 7) || 1;
      key = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-W${String(wk).padStart(2, "0")}`;
    } else {
      key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    }

    const cur = byKey.get(key) ?? { gmv: 0, orders: 0, followers: 0 };
    cur.gmv += s.gmv;
    cur.orders += s.paidOrders;
    cur.followers += s.newFollowers;
    byKey.set(key, cur);
  }

  return [...byKey.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([label, v]) => ({ label, ...v }));
}

export function filterByDateRange(
  sessions: LiveSession[],
  from: Date,
  to: Date
): LiveSession[] {
  return sessions.filter((s) => {
    const t = s.date.getTime();
    return t >= from.getTime() && t <= to.getTime();
  });
}

export function getTopProducts(
  products: ProductRow[],
  sortBy: "gmv" | "orders" | "sold",
  n: number
): ProductRow[] {
  return [...products]
    .sort((a, b) => {
      if (sortBy === "gmv") return b.liveDirectGmv - a.liveDirectGmv;
      if (sortBy === "orders") return b.liveOrders - a.liveOrders;
      return b.liveProductsSold - a.liveProductsSold;
    })
    .slice(0, n);
}
