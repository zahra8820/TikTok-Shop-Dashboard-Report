"use client";

import { ChartCard } from "./ChartCard";
import type { LiveSession } from "@/lib/types";

interface GmvSectionProps {
  sessions: LiveSession[];
}

export function GmvSection({ sessions }: GmvSectionProps) {
  if (sessions.length === 0) return null;

  const chartData = sessions.slice(0, 15).map((s, i) => ({
    name: s.date.toLocaleDateString("id-ID", { day: "2-digit", month: "short" }),
    value: s.gmv,
  }));

  const metrics = [
    { key: "GMV", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.gmv })) },
    { key: "GMV/jam", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.gmvPerHour })) },
    { key: "Order", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.paidOrders })) },
    { key: "CTR (%)", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.ctr * 100 })) },
    { key: "CO (%)", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.coRate * 100 })) },
  ];

  const convRate = (s: LiveSession) =>
    s.totalViewers > 0 ? (s.paidOrders / s.totalViewers) * 100 : 0;
  const roi = (s: LiveSession) =>
    s.adsSpending > 0 ? (s.gmv / s.adsSpending) * 100 : 0;

  const allMetrics = [
    ...metrics,
    {
      key: "Conversion (%)",
      data: sessions.map((s, i) => ({ name: String(i + 1), value: convRate(s) })),
    },
    {
      key: "ROI (%)",
      data: sessions.map((s, i) => ({ name: String(i + 1), value: roi(s) })),
    },
  ];

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">GMV Performance</h2>
      <div className="overflow-x-auto mb-4">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-3 py-2 text-left">Tanggal</th>
              <th className="px-3 py-2 text-right">Duration</th>
              <th className="px-3 py-2 text-right">GMV</th>
              <th className="px-3 py-2 text-right">GMV/jam</th>
              <th className="px-3 py-2 text-right">Order</th>
              <th className="px-3 py-2 text-right">Item Sold</th>
              <th className="px-3 py-2 text-right">CTR</th>
              <th className="px-3 py-2 text-right">CO</th>
              <th className="px-3 py-2 text-right">Conv</th>
              <th className="px-3 py-2 text-right">ROI</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s, i) => (
              <tr key={i} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-3 py-2">
                  {s.date.toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-3 py-2 text-right">{s.durationHours}h</td>
                <td className="px-3 py-2 text-right">
                  Rp {s.gmv.toLocaleString("id-ID")}
                </td>
                <td className="px-3 py-2 text-right">
                  Rp {s.gmvPerHour.toLocaleString("id-ID")}
                </td>
                <td className="px-3 py-2 text-right">{s.paidOrders}</td>
                <td className="px-3 py-2 text-right">{s.paidOrders}</td>
                <td className="px-3 py-2 text-right">{(s.ctr * 100).toFixed(2)}%</td>
                <td className="px-3 py-2 text-right">{(s.coRate * 100).toFixed(2)}%</td>
                <td className="px-3 py-2 text-right">{convRate(s).toFixed(2)}%</td>
                <td className="px-3 py-2 text-right">
                  {s.adsSpending > 0 ? roi(s).toFixed(1) + "%" : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {allMetrics.map((m) => (
          <ChartCard key={m.key} title={m.key} data={m.data} />
        ))}
      </div>
    </section>
  );
}
