"use client";

import { getTopProducts } from "@/lib/metrics";
import { ChartCard } from "./ChartCard";
import type { ProductRow, ProductParseResult } from "@/lib/types";

interface ProductSkuSectionProps {
  productData: ProductParseResult | null;
}

export function ProductSkuSection({ productData }: ProductSkuSectionProps) {
  if (!productData || productData.products.length === 0) {
    return (
      <section className="p-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Product SKU</h2>
        <p className="text-gray-500">Upload file Product Analytics untuk melihat top produk.</p>
      </section>
    );
  }

  const top5 = getTopProducts(productData.products, "gmv", 5);
  const chartData = top5.map((p, i) => ({
    name: p.productInfo.slice(0, 20) + (p.productInfo.length > 20 ? "…" : ""),
    value: p.liveDirectGmv,
  }));

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Product SKU — {productData.periodLabel}
      </h2>
      <p className="text-sm text-gray-500 mb-4">Top 5 produk terlaris (by GMV)</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-3 py-2 text-left">Produk</th>
                <th className="px-3 py-2 text-right">Live GMV</th>
                <th className="px-3 py-2 text-right">Orders</th>
                <th className="px-3 py-2 text-right">Sold</th>
              </tr>
            </thead>
            <tbody>
              {top5.map((p, i) => (
                <tr key={i} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-3 py-2 max-w-[200px] truncate" title={p.productInfo}>
                    {p.productInfo}
                  </td>
                  <td className="px-3 py-2 text-right">
                    Rp {p.liveDirectGmv.toLocaleString("id-ID")}
                  </td>
                  <td className="px-3 py-2 text-right">{p.liveOrders}</td>
                  <td className="px-3 py-2 text-right">{p.liveProductsSold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ChartCard title="Top 5 GMV" data={chartData} />
      </div>
    </section>
  );
}
