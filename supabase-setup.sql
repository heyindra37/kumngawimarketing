-- Jalankan query ini di Supabase SQL Editor
-- https://app.supabase.com → pilih project → SQL Editor

CREATE TABLE patient_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_date DATE NOT NULL DEFAULT CURRENT_DATE,
  patient_number INT NOT NULL,
  sources TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Aktifkan Row Level Security (RLS) — boleh dibuka untuk semua karena tidak ada login
ALTER TABLE patient_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations" ON patient_entries
  FOR ALL USING (true) WITH CHECK (true);
