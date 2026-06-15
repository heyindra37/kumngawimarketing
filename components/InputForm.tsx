"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { SOURCES } from "@/types";

interface Props {
  onSuccess: () => void;
}

export default function InputForm({ onSuccess }: Props) {
  const [patientNumber, setPatientNumber] = useState("");
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleSource = (source: string) => {
    setSelectedSources((prev) =>
      prev.includes(source) ? prev.filter((s) => s !== source) : [...prev, source]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!patientNumber || parseInt(patientNumber) < 1) {
      setError("Masukkan nomor pasien yang valid.");
      return;
    }
    if (selectedSources.length === 0) {
      setError("Pilih minimal satu sumber informasi.");
      return;
    }

    setLoading(true);
    const today = new Date().toISOString().split("T")[0];

    const { error: dbError } = await getSupabase().from("patient_entries").insert({
      entry_date: today,
      patient_number: parseInt(patientNumber),
      sources: selectedSources,
    });

    setLoading(false);

    if (dbError) {
      setError("Gagal menyimpan data: " + dbError.message);
      return;
    }

    setPatientNumber("");
    setSelectedSources([]);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-5">
      <h2 className="text-lg font-semibold text-gray-800">Input Pasien Baru</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Pasien Baru Ke-
        </label>
        <input
          type="number"
          min={1}
          value={patientNumber}
          onChange={(e) => setPatientNumber(e.target.value)}
          placeholder="Contoh: 5"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tahu KUM Ngawi darimana?
        </label>
        <div className="space-y-2">
          {SOURCES.map((source, index) => (
            <label key={source} className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedSources.includes(source)}
                onChange={() => toggleSource(source)}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">
                <span className="font-medium text-gray-400 mr-1">{index + 1}.</span>
                {source}
              </span>
            </label>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
      >
        {loading ? "Menyimpan..." : "Simpan Data Pasien"}
      </button>
    </form>
  );
}
