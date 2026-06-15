"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState, useCallback } from "react";
import { getSupabase } from "@/lib/supabase";
import { SOURCES, PatientEntry } from "@/types";
import MonthFilter from "@/components/MonthFilter";
import RekapChart from "@/components/RekapChart";
import RekapTable from "@/components/RekapTable";

export default function RekapPage() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [entries, setEntries] = useState<PatientEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
    const endDate = new Date(year, month, 0).toISOString().split("T")[0];

    const { data } = await getSupabase()
      .from("patient_entries")
      .select("*")
      .gte("entry_date", startDate)
      .lte("entry_date", endDate);

    setEntries(data ?? []);
    setLoading(false);
  }, [month, year]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const sourceCounts = SOURCES.map((source) => {
    const count = entries.filter((e) => e.sources.includes(source)).length;
    return { name: source, count };
  });

  const totalMentions = sourceCounts.reduce((sum, s) => sum + s.count, 0);
  const totalPatients = entries.length;

  const chartData = sourceCounts.map((s, i) => ({
    name: s.name,
    shortName: `${i + 1}. ${s.name.length > 18 ? s.name.slice(0, 18) + "…" : s.name}`,
    count: s.count,
  }));

  const tableData = sourceCounts.map((s) => ({
    name: s.name,
    count: s.count,
    percentage: totalMentions > 0 ? (s.count / totalMentions) * 100 : 0,
  }));

  const handleExportCSV = () => {
    const monthName = new Date(year, month - 1, 1).toLocaleDateString("id-ID", {
      month: "long",
      year: "numeric",
    });

    const rows = [
      ["Sumber Informasi", "Jumlah Pasien", "Persentase"],
      ...tableData.map((r) => [
        r.name,
        r.count.toString(),
        totalMentions > 0 ? r.percentage.toFixed(1) + "%" : "0%",
      ]),
      ["", "", ""],
      ["Total Pasien", totalPatients.toString(), ""],
    ];

    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rekap-kum-ngawi-${monthName.replace(" ", "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Rekap Bulanan</h2>
          <p className="text-sm text-gray-500">Data sumber informasi pasien baru</p>
        </div>
        <MonthFilter
          month={month}
          year={year}
          onMonthChange={setMonth}
          onYearChange={setYear}
        />
      </div>

      {loading ? (
        <div className="text-center text-sm text-gray-400 py-16">Memuat data...</div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl shadow p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">{totalPatients}</p>
              <p className="text-xs text-gray-500 mt-1">Total Pasien</p>
            </div>
            <div className="bg-white rounded-2xl shadow p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">{totalMentions}</p>
              <p className="text-xs text-gray-500 mt-1">Total Respons Sumber</p>
            </div>
            <div className="bg-white rounded-2xl shadow p-4 text-center col-span-2 sm:col-span-1">
              <p className="text-2xl font-bold text-amber-600">
                {totalPatients > 0 ? (totalMentions / totalPatients).toFixed(1) : "0"}
              </p>
              <p className="text-xs text-gray-500 mt-1">Rata-rata Sumber/Pasien</p>
            </div>
          </div>

          <RekapChart data={chartData} />
          <RekapTable
            data={tableData}
            totalPatients={totalMentions}
            onExportCSV={handleExportCSV}
          />
        </>
      )}
    </div>
  );
}
