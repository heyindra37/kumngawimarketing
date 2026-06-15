"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState, useCallback } from "react";
import InputForm from "@/components/InputForm";
import TodayList from "@/components/TodayList";
import { getSupabase } from "@/lib/supabase";
import { PatientEntry } from "@/types";

export default function Home() {
  const [todayEntries, setTodayEntries] = useState<PatientEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchToday = useCallback(async () => {
    const today = new Date().toISOString().split("T")[0];
    const { data } = await getSupabase()
      .from("patient_entries")
      .select("*")
      .eq("entry_date", today)
      .order("created_at", { ascending: false });

    setTodayEntries(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchToday();
  }, [fetchToday]);

  const todayDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-500">{todayDate}</p>
        <h2 className="text-xl font-bold text-gray-900">Input Pasien Baru</h2>
      </div>

      <InputForm onSuccess={fetchToday} />

      {loading ? (
        <div className="text-center text-sm text-gray-400 py-8">Memuat data...</div>
      ) : (
        <TodayList entries={todayEntries} onDelete={fetchToday} />
      )}
    </div>
  );
}
