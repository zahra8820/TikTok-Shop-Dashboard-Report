"use client";

import { useState } from "react";
import {
  filterByDateRange,
  aggregateByPeriod,
} from "@/lib/metrics";
import { ChartCard } from "./ChartCard";
import type { LiveSession } from "@/lib/types";

type PeriodFilter = "day" | "week" | "month" | "custom";
const PERIOD_OPTIONS: { value: PeriodFilter; label: string }[] = [
  { value: "day", label: "Per hari" },
  { value: "week", label: "Per minggu" },
  { value: "month", label: "Per bulan" },
];

interface SummarySectionProps {
  sessions: LiveSession[];
}

export function SummarySection({ sessions }: SummarySectionProps) {
  const [period, setPeriod] = useState<PeriodFilter>("day");

  if (sessions.length === 0) return null;

  const filtered =
    period === "custom"
      ? sessions
      : filterByDateRange(
          sessions,
          new Date(Math.min(...sessions.map((s) => s.date.getTime()))),
          new Date(Math.max(...sessions.map((s) => s.date.getTime())))
        );

  const aggregated =
    period !== "custom"
      ? aggregateByPeriod(filtered, period as "day" | "week" | "month")
      : [];

  const chartData = aggregated.map((a) => ({
    name: a.label,
    value: a.gmv,
  }));

  const last7 =
    aggregated.length >= 2
      ? aggregated.slice(-2).map((a) => ({
          label: a.label,
          gmv: a.gmv,
          orders: a.orders,
        }))
      : [];

  const insight =
    period === "week" && last7.length === 2
      ? `Perbandingan 2 minggu terakhir: GMV ${last7[1]!.gmv > last7[0]!.gmv ? "naik" : "turun"} ${Math.abs(((last7[1]!.gmv - last7[0]!.gmv) / (last7[0]!.gmv || 1)) * 100).toFixed(1)}%.`
      : period === "month" && aggregated.length >= 2
        ? `Perbandingan bulanan: ${aggregated[aggregated.length - 1]!.gmv > (aggregated[aggregated.length - 2]?.gmv ?? 0) ? "trend naik" : "perlu evaluasi strategi"} dalam periode ini.`
        : "Breakdown data berdasarkan periode terpilih.";

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Summary & Insight Analysis
      </h2>
      <div className="flex flex-wrap gap-2 mb-4">
        {PERIOD_OPTIONS.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => setPeriod(o.value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              period === o.value
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="mb-4">
        <ChartCard title="GMV per Periode" data={chartData} type="line" />
      </div>
      <div className="overflow-x-auto mb-4">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-3 py-2 text-left">Periode</th>
              <th className="px-3 py-2 text-right">GMV</th>
              <th className="px-3 py-2 text-right">Orders</th>
              <th className="px-3 py-2 text-right">Followers</th>
            </tr>
          </thead>
          <tbody>
            {aggregated.map((a, i) => (
              <tr key={i} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-3 py-2">{a.label}</td>
                <td className="px-3 py-2 text-right">
                  Rp {a.gmv.toLocaleString("id-ID")}
                </td>
                <td className="px-3 py-2 text-right">{a.orders}</td>
                <td className="px-3 py-2 text-right">{a.followers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 rounded-2xl shadow-sm border border-gray-200 bg-gray-50">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Insight</h3>
        <p className="text-sm text-gray-600">{insight}</p>
      </div>
    </section>
  );
}
