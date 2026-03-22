"use client";

import { aggregateSessions } from "@/lib/metrics";
import {
  generateRecommendations,
  getHardSellingCaptions,
} from "@/lib/insights/id";
import type { LiveSession } from "@/lib/types";

interface RecommendationsPanelProps {
  sessions: LiveSession[];
}

export function RecommendationsPanel({ sessions }: RecommendationsPanelProps) {
  if (sessions.length === 0) return null;

  const agg = aggregateSessions(sessions);
  const recs = generateRecommendations(
    agg.avgTtr,
    agg.avgCtr,
    agg.avgCoRate,
    agg.avgAov
  );
  const captions = getHardSellingCaptions(recs);

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Overview Recommendation
      </h2>
      <div className="overflow-x-auto mb-4">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-3 py-2 text-left">Metric yang perlu di-improve</th>
              <th className="px-3 py-2 text-left">Alasan</th>
              <th className="px-3 py-2 text-left">Cara improvement</th>
            </tr>
          </thead>
          <tbody>
            {recs.map((r, i) => (
              <tr key={i} className="border-t border-gray-200 hover:bg-gray-50">
                <td className="px-3 py-2 font-medium">{r.metric}</td>
                <td className="px-3 py-2 text-gray-600">{r.reason}</td>
                <td className="px-3 py-2 text-gray-700">{r.strategy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 rounded-2xl shadow-sm border border-gray-200 bg-gray-50">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Caption untuk share ke brand
        </h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          {captions.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
