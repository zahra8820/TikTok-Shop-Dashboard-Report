"use client";

import { useRef } from "react";
import * as XLSX from "xlsx";
import { parseLiveWorkbook } from "@/lib/excel/liveReport";
import { parseProductWorkbook } from "@/lib/excel/productReport";
import type { LiveSession, ProductRow, ProductParseResult } from "@/lib/types";

interface UploadPanelProps {
  onLiveData: (sessions: LiveSession[]) => void;
  onProductData: (result: ProductParseResult) => void;
}

export function UploadPanel({ onLiveData, onProductData }: UploadPanelProps) {
  const liveRef = useRef<HTMLInputElement>(null);
  const productRef = useRef<HTMLInputElement>(null);

  const handleFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "live" | "product"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const buf = ev.target?.result;
      if (!(buf instanceof ArrayBuffer)) return;
      const wb = XLSX.read(buf, { type: "array" });
      if (type === "live") {
        const sessions = parseLiveWorkbook(wb);
        onLiveData(sessions);
      } else {
        const result = parseProductWorkbook(wb, file.name);
        onProductData(result);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="flex flex-wrap gap-4 p-4 rounded-2xl shadow-sm border border-gray-200 bg-white">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Upload Live Streaming & Engagement
        </label>
        <input
          ref={liveRef}
          type="file"
          accept=".xlsx,.xls"
          onChange={(e) => handleFile(e, "live")}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => liveRef.current?.click()}
          className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 text-sm font-medium hover:bg-gray-50"
        >
          Pilih File Excel
        </button>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Upload Product SKU
        </label>
        <input
          ref={productRef}
          type="file"
          accept=".xlsx,.xls"
          onChange={(e) => handleFile(e, "product")}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => productRef.current?.click()}
          className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 text-sm font-medium hover:bg-gray-50"
        >
          Pilih File Excel
        </button>
      </div>
    </div>
  );
}
