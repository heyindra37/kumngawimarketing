export interface PatientEntry {
  id: string;
  entry_date: string;
  patient_number: number;
  sources: string[];
  created_at: string;
}

export const SOURCES = [
  "Pernah mengantar keluarga berobat",
  "Dari keluarga/tetangga/teman",
  "Google Maps",
  "Sosmed (IG/TikTok) atau Internet",
  "Grup WA/WA Story",
  "Baliho KUM Ngawi",
  "Kegiatan CSR KUM Ngawi",
  "Kegiatan Car Free Day KUM Ngawi",
  "Lewat Depan Klinik",
  "Rujukan dari dokter lain",
] as const;

export type Source = (typeof SOURCES)[number];
