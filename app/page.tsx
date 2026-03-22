"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadPanel } from "@/components/UploadPanel";
import { OverviewSection } from "@/components/OverviewSection";
import { GmvSection } from "@/components/GmvSection";
import { EngagementSection } from "@/components/EngagementSection";
import { ProductSkuSection } from "@/components/ProductSkuSection";
import { SessionCompareSection } from "@/components/SessionCompareSection";
import { SummarySection } from "@/components/SummarySection";
import { RecommendationsPanel } from "@/components/RecommendationsPanel";
import { createClient } from "@/lib/supabase/client";
import type { LiveSession, ProductParseResult } from "@/lib/types";

export default function Home() {
  const router = useRouter();
  const [sessions, setSessions] = useState<LiveSession[]>([]);
  const [productData, setProductData] = useState<ProductParseResult | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const hasData = sessions.length > 0 || (productData?.products?.length ?? 0) > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-gray-900">
            Live Streaming Report
          </h1>
          <div className="flex items-center gap-4">
            <UploadPanel
              onLiveData={setSessions}
              onProductData={setProductData}
            />
            {hasData && (
              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-lg bg-gray-800 text-white text-sm font-medium hover:bg-gray-700"
              >
                Download PDF
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main id="report-content" className="max-w-7xl mx-auto py-6">
        <OverviewSection sessions={sessions} />
        <GmvSection sessions={sessions} />
        <EngagementSection sessions={sessions} />
        <ProductSkuSection productData={productData} />
        <SessionCompareSection sessions={sessions} />
        <SummarySection sessions={sessions} />
        <RecommendationsPanel sessions={sessions} />
      </main>
    </div>
  );
}
