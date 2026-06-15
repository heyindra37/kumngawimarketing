import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KUM Ngawi - Rekap Pasien Baru",
  description: "Aplikasi rekap sumber informasi pasien baru Klinik Utama Mata RSMS Ngawi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <header className="bg-blue-700 text-white shadow">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold leading-tight">KUM Ngawi</h1>
              <p className="text-blue-200 text-xs">Klinik Utama Mata RSMS Ngawi</p>
            </div>
            <nav className="flex gap-4 text-sm font-medium">
              <Link href="/" className="hover:text-blue-200 transition-colors">
                Input
              </Link>
              <Link href="/rekap" className="hover:text-blue-200 transition-colors">
                Rekap
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
