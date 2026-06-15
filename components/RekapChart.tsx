"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface ChartData {
  name: string;
  shortName: string;
  count: number;
}

interface Props {
  data: ChartData[];
}

const COLORS = [
  "#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6",
  "#06b6d4", "#84cc16", "#f97316", "#ec4899", "#6366f1",
];

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { payload: ChartData; value: number }[] }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm max-w-xs">
        <p className="font-medium text-gray-800">{payload[0].payload.name}</p>
        <p className="text-blue-600 font-semibold">{payload[0].value} pasien</p>
      </div>
    );
  }
  return null;
};

export default function RekapChart({ data }: Props) {
  if (data.every((d) => d.count === 0)) {
    return (
      <div className="bg-white rounded-2xl shadow p-6 text-center text-gray-400 text-sm">
        Tidak ada data untuk bulan ini.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-base font-semibold text-gray-800 mb-4">Grafik Sumber Informasi</h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 80 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="shortName"
            tick={{ fontSize: 11, fill: "#6b7280" }}
            angle={-40}
            textAnchor="end"
            interval={0}
          />
          <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
