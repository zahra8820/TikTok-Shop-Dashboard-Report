"use client";

import { aggregateSessions } from "@/lib/metrics";
import { formatOverviewInsight } from "@/lib/insights/id";
import type { LiveSession } from "@/lib/types";

interface OverviewSectionProps {
  sessions: LiveSession[];
}

export function OverviewSection({ sessions }: OverviewSectionProps) {
  if (sessions.length === 0) {
    return (
      <section className="p-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Overview</h2>
        <p className="text-gray-500">Upload file live streaming untuk melihat ringkasan.</p>
      </section>
    );
  }

  const agg = aggregateSessions(sessions);
  const insight = formatOverviewInsight(
    agg.totalGmv,
    agg.totalOrders,
    agg.avgCtr,
    agg.avgTtr,
    agg.avgCoRate
  );

  const cards = [
    {
      label: "GMV",
      value: `Rp ${agg.totalGmv.toLocaleString("id-ID")}`,
    },
    {
      label: "Items Sold",
      value: agg.totalItemsSold.toLocaleString(),
    },
    {
      label: "CTR",
      value: `${(agg.avgCtr * 100).toFixed(2)}%`,
    },
    {
      label: "TTR",
      value: `${(agg.avgTtr * 100).toFixed(2)}%`,
    },
  ];

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="h-44 rounded-2xl shadow-sm border border-gray-200 bg-white p-4 flex flex-col justify-between"
          >
            <span className="text-sm text-gray-500">{c.label}</span>
            <span className="text-lg font-semibold text-gray-900">{c.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 p-4 rounded-2xl shadow-sm border border-gray-200 bg-gray-50">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Interpretasi</h3>
        <p className="text-sm text-gray-600">{insight}</p>
      </div>
    </section>
  );
}
