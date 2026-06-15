"use client";

import { PatientEntry } from "@/types";
import { getSupabase } from "@/lib/supabase";
import { useState } from "react";

interface Props {
  entries: PatientEntry[];
  onDelete: () => void;
}

export default function TodayList({ entries, onDelete }: Props) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    await getSupabase().from("patient_entries").delete().eq("id", id);
    setDeletingId(null);
    onDelete();
  };

  if (entries.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow p-6 text-center text-gray-400 text-sm">
        Belum ada data pasien hari ini.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800">
          Data Hari Ini
          <span className="ml-2 text-sm font-normal text-gray-500">
            ({entries.length} pasien)
          </span>
        </h2>
      </div>
      <div className="divide-y divide-gray-50">
        {entries.map((entry) => (
          <div key={entry.id} className="px-6 py-4 flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 mb-1">
                Pasien ke-{entry.patient_number}
              </p>
              <div className="flex flex-wrap gap-1">
                {entry.sources.map((source) => (
                  <span
                    key={source}
                    className="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full"
                  >
                    {source}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => handleDelete(entry.id)}
              disabled={deletingId === entry.id}
              className="shrink-0 text-xs text-red-500 hover:text-red-700 disabled:opacity-40 transition-colors"
            >
              {deletingId === entry.id ? "..." : "Hapus"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
