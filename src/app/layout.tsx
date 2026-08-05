import type { Metadata } from 'next';
// 1. Ganti import dari Poppins menjadi Inter
import { Inter } from 'next/font/google'; 
import './globals.css';

// 2. Konfigurasi Inter (lebih simpel dari Poppins)
const inter = Inter({ subsets: ['latin'] }); 

export const metadata: Metadata = {
  title: 'BonCoz - Manajemen Kost',
  description: 'Aplikasi manajemen kost modern',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      {/* 3. Panggil inter.className di body */}
      <body className="text-slate-900 bg-[#FAFAFA]">
        {children}
      </body>
    </html>
  );
}