"use client";

import {
  getTopSessions,
  getBottomSessions,
  getHighPotentialSessions,
} from "@/lib/metrics";
import type { LiveSession } from "@/lib/types";

interface SessionCompareSectionProps {
  sessions: LiveSession[];
}

function SessionBlock({
  title,
  sessions,
  insight,
}: {
  title: string;
  sessions: LiveSession[];
  insight: string;
}) {
  return (
    <div className="flex-1 min-w-0 border border-gray-200 rounded-2xl shadow-sm bg-white overflow-hidden">
      <div className="px-4 py-2 bg-gray-100 border-b border-gray-200">
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-600 mb-3">{insight}</p>
        <div className="space-y-2">
          {sessions.slice(0, 3).map((s, i) => (
            <div
              key={i}
              className="text-sm border border-gray-200 rounded-lg p-2 bg-gray-50"
            >
              <span className="font-medium">
                {s.date.toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <span className="ml-2 text-gray-600">
                GMV Rp {s.gmv.toLocaleString("id-ID")} · {s.paidOrders} order ·{" "}
                {s.newFollowers} followers
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SessionCompareSection({ sessions }: SessionCompareSectionProps) {
  if (sessions.length === 0) return null;

  const top3 = getTopSessions(sessions, "gmv", 3);
  const bottom3 = getBottomSessions(sessions, "gmv", 3);
  const highPot = getHighPotentialSessions(sessions, 3);

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Live Time Session Performance Analysis
      </h2>
      <div className="flex flex-col lg:flex-row gap-4">
        <SessionBlock
          title="Top Performing (Top 3)"
          sessions={top3}
          insight="Sesi dengan GMV tertinggi. Pertahankan format & timing yang sudah terbukti efektif."
        />
        <SessionBlock
          title="Non Top Performing (Bottom 3)"
          sessions={bottom3}
          insight="Sesi dengan GMV terendah. Cek durasi, waktu tayang, dan pilihan produk."
        />
        <SessionBlock
          title="High Potential"
          sessions={highPot}
          insight="Viewer tinggi tapi GMV belum optimal—potensi konversi belum tergarap maksimal."
        />
      </div>
    </section>
  );
}
