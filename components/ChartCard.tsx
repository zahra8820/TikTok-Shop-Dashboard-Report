"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface ChartCardProps {
  title: string;
  data: { name: string; value: number }[];
  type?: "bar" | "line";
}

export function ChartCard({ title, data, type = "bar" }: ChartCardProps) {
  const chartData = (data ?? []).map((d) => ({
    ...d,
    name: d.name.length > 12 ? d.name.slice(0, 10) + "…" : d.name,
  }));
  if (chartData.length === 0)
    return (
      <div className="h-44 rounded-2xl shadow-sm border border-gray-200 bg-white p-4 flex flex-col">
        <h3 className="text-sm font-medium text-gray-700">{title}</h3>
        <p className="text-xs text-gray-500 mt-2">Tidak ada data</p>
      </div>
    );

  return (
    <div className="h-44 rounded-2xl shadow-sm border border-gray-200 bg-white p-4 flex flex-col">
      <h3 className="text-sm font-medium text-gray-700 mb-2 truncate">{title}</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          {type === "line" ? (
            <LineChart data={chartData}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#171717" strokeWidth={1.5} />
            </LineChart>
          ) : (
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#374151" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
