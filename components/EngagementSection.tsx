"use client";

import { ChartCard } from "./ChartCard";
import type { LiveSession } from "@/lib/types";

interface EngagementSectionProps {
  sessions: LiveSession[];
}

export function EngagementSection({ sessions }: EngagementSectionProps) {
  if (sessions.length === 0) return null;

  const engagementRate = (s: LiveSession) =>
    s.totalViewers > 0
      ? ((s.share + s.newFollowers + s.commentRate) / s.totalViewers) * 100
      : 0;

  const metrics = [
    { key: "Total Viewers", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.totalViewers })) },
    { key: "Watch PV", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.watchPv })) },
    { key: "New Followers", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.newFollowers })) },
    { key: "Share", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.share })) },
    { key: "Comment Rate", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.commentRate })) },
    { key: "TTR (%)", data: sessions.map((s, i) => ({ name: String(i + 1), value: s.ttr * 100 })) },
    { key: "Engagement Rate (%)", data: sessions.map((s, i) => ({ name: String(i + 1), value: engagementRate(s) })) },
  ];

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Engagement Performance</h2>
      <div className="overflow-x-auto mb-4">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-3 py-2 text-left">Tanggal</th>
              <th className="px-3 py-2 text-right">Views</th>
              <th className="px-3 py-2 text-right">Watch PV</th>
              <th className="px-3 py-2 text-right">New Followers</th>
              <th className="px-3 py-2 text-right">Share</th>
              <th className="px-3 py-2 text-right">TTR</th>
              <th className="px-3 py-2 text-right">Eng. Rate</th>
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
                <td className="px-3 py-2 text-right">{s.totalViewers.toLocaleString()}</td>
                <td className="px-3 py-2 text-right">{s.watchPv.toLocaleString()}</td>
                <td className="px-3 py-2 text-right">{s.newFollowers}</td>
                <td className="px-3 py-2 text-right">{s.share}</td>
                <td className="px-3 py-2 text-right">{(s.ttr * 100).toFixed(2)}%</td>
                <td className="px-3 py-2 text-right">{engagementRate(s).toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <ChartCard key={m.key} title={m.key} data={m.data} />
        ))}
      </div>
    </section>
  );
}
