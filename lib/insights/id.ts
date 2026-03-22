const BENCHMARK = {
  ttr: 3.86,
  ctr: 21.94,
  coRate: 3.63,
  aovUsd: 5.3,
};

const IDR_PER_USD = 16000;

export interface RecommendationRow {
  metric: string;
  reason: string;
  strategy: string;
}

export function generateRecommendations(
  avgTtr: number,
  avgCtr: number,
  avgCoRate: number,
  avgAovIdr: number
): RecommendationRow[] {
  const rows: RecommendationRow[] = [];
  const aovUsd = avgAovIdr / IDR_PER_USD;

  if (avgTtr < BENCHMARK.ttr / 100) {
    rows.push({
      metric: "TTR (Time to Read)",
      reason: `TTR (${(avgTtr * 100).toFixed(2)}%) di bawah benchmark ${BENCHMARK.ttr}%. Viewer kurang tertahan di awal live.`,
      strategy: "Perkuat visual & hook 5 detik pertama. Buat thumbnail & opening yang mencuri perhatian. Tes A/B beberapa format pembukaan.",
    });
  }

  if (avgCtr < BENCHMARK.ctr / 100) {
    rows.push({
      metric: "CTR (Click-Through Rate)",
      reason: `CTR (${(avgCtr * 100).toFixed(2)}%) di bawah benchmark ${BENCHMARK.ctr}%. Positioning produk di live kurang menarik klik.`,
      strategy: "Tata ulang urutan produk, highlight best-seller di awal. Perbaiki product card & CTA di layar live.",
    });
  }

  if (avgCoRate < BENCHMARK.coRate / 100) {
    rows.push({
      metric: "CO Rate (Checkout Rate)",
      reason: `CO Rate (${(avgCoRate * 100).toFixed(2)}%) di bawah benchmark ${BENCHMARK.coRate}%. Offer & urgency kurang kuat.`,
      strategy: "Tingkatkan limited stock, countdown, dan bundle deals. Gunakan urgency copy yang jelas.",
    });
  }

  if (aovUsd < BENCHMARK.aovUsd && avgAovIdr > 0) {
    rows.push({
      metric: "AOV (Average Order Value)",
      reason: `AOV (Rp ${avgAovIdr.toLocaleString("id-ID")} / ~$${aovUsd.toFixed(2)}) di bawah benchmark $${BENCHMARK.aovUsd}.`,
      strategy: "Optimalkan bundling & upselling. Tawarkan paket combo dengan diskon lebih menarik.",
    });
  }

  if (rows.length === 0) {
    rows.push({
      metric: "Performa",
      reason: "Metrik utama mendekati atau melebihi benchmark.",
      strategy: "Pertahankan momentum. Eksperimen dengan format baru untuk scaling.",
    });
  }

  return rows;
}

export function getHardSellingCaptions(recommendations: RecommendationRow[]): string[] {
  const captions: string[] = [];
  for (const r of recommendations) {
    if (r.metric === "TTR (Time to Read)")
      captions.push("5 detik pertama = deal atau tidak. Investasi di thumbnail & hook!");
    if (r.metric === "CTR (Click-Through Rate)")
      captions.push("Produk kurang keliatan? Tata ulang. Best-seller di depan. CTA jelas!");
    if (r.metric === "CO Rate (Checkout Rate)")
      captions.push("Urgency lemah = cart kosong. Limited stock, countdown, bundle—pakai sekarang!");
    if (r.metric === "AOV (Average Order Value)")
      captions.push("Bundling = AOV naik. Kombo paket + diskon = win-win!");
  }
  if (captions.length === 0) captions.push("Benchmark tercapai. Scale dengan konsistensi!");
  return captions;
}

export function formatOverviewInsight(
  totalGmv: number,
  totalOrders: number,
  avgCtr: number,
  avgTtr: number,
  avgCoRate: number
): string {
  const parts: string[] = [];
  parts.push(
    `Total GMV Rp ${totalGmv.toLocaleString("id-ID")} dari ${totalOrders} order.`
  );
  const ctrPct = (avgCtr * 100).toFixed(2);
  const ttrPct = (avgTtr * 100).toFixed(2);
  const coPct = (avgCoRate * 100).toFixed(2);
  if (avgCtr >= BENCHMARK.ctr / 100)
    parts.push(`CTR ${ctrPct}% memenuhi benchmark.`);
  else parts.push(`CTR ${ctrPct}% perlu ditingkatkan (benchmark ${BENCHMARK.ctr}%).`);
  if (avgTtr >= BENCHMARK.ttr / 100)
    parts.push(`TTR ${ttrPct}% memenuhi benchmark.`);
  else parts.push(`TTR ${ttrPct}% di bawah benchmark—fokus pada hook awal.`);
  if (avgCoRate >= BENCHMARK.coRate / 100)
    parts.push(`CO Rate ${coPct}% solid.`);
  else parts.push(`CO Rate ${coPct}% bisa naik dengan offer & urgency.`);
  return parts.join(" ");
}
