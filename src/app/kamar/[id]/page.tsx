import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckSquare, User, MessageCircle } from 'lucide-react';

// Fungsi format Rupiah
const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0 }).format(angka);
};

// Ubah tipe params menjadi Promise
export default async function DetailKamar({ params }: { params: Promise<{ id: string }> }) {
  // Tunggu params selesai dimuat
  const resolvedParams = await params;

  // 1. Ambil data kamar dari database berdasarkan ID
  const room = await prisma.room.findUnique({
    where: { id: resolvedParams.id }
  });

  // Jika kamar tidak ditemukan, tampilkan halaman 404
  if (!room) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-800 font-sans pb-24">
      
      {/* Navbar Simple */}
      <nav className="bg-white border-b border-slate-200 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-semibold transition-colors">
            <ArrowLeft size={20} /> Kembali ke Beranda
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* KOLOM KIRI (INFORMASI UTAMA) */}
          <div className="flex-1 space-y-8">
            
            {/* Foto Utama & Thumbnail */}
            <div className="space-y-4">
              <div className="w-full aspect-[16/9] bg-slate-200 rounded-3xl overflow-hidden relative border border-slate-200">
                {room.foto_url ? (
                  <img src={room.foto_url} alt={`Kamar ${room.nomor_kamar}`} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400 font-medium">
                    [ Foto Utama Kamar {room.nomor_kamar} ]
                  </div>
                )}
              </div>
              
              {/* Thumbnail 5 Kotak */}
              <div className="grid grid-cols-5 gap-3">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="aspect-[4/3] bg-white border border-slate-200 rounded-xl flex items-center justify-center text-xs text-slate-400 font-medium hover:border-blue-500 cursor-pointer transition-colors">
                    Foto {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Informasi Kamar */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-4 mb-4">INFORMASI KAMAR</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Nomor Kamar</span>
                  <span className="font-bold">{room.nomor_kamar}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Lantai</span>
                  <span className="font-bold">Lantai 1 (Statis)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Luas Kamar</span>
                  <span className="font-bold">3 x 4 meter (Statis)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Tipe</span>
                  <span className="font-bold">{room.tipe}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Kapasitas</span>
                  <span className="font-bold">1 orang (Statis)</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Orientasi</span>
                  <span className="font-bold">Menghadap Timur (Statis)</span>
                </div>
              </div>
            </div>

            {/* Fasilitas Kamar */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-4 mb-6">FASILITAS KAMAR</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Kita gunakan data statis sementara sesuai desain wireframe */}
                {['WiFi Gratis', 'AC', 'Kamar Mandi Dalam', 'Lemari Pakaian', 'Meja Belajar', 'Kasur & Bantal', 'Jendela', 'Stopkontak', 'Gantungan Baju'].map((fasilitas, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                    <CheckSquare size={18} className="text-slate-900" /> {fasilitas}
                  </div>
                ))}
              </div>
            </div>

            {/* Peraturan Kamar */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-4 mb-4">PERATURAN KAMAR</h2>
              <ul className="space-y-3 text-sm text-slate-600 font-medium list-disc list-inside">
                <li>Tidak merokok di dalam kamar dan area gedung.</li>
                <li>Tamu tidak diizinkan menginap (kecuali ijin tertulis).</li>
                <li>Jam malam pukul 22.00 WIB.</li>
                <li>Menjaga kebersihan kamar dan area bersama.</li>
                <li>Tidak diperbolehkan memelihara hewan peliharaan.</li>
                <li>Biaya kerusakan ditanggung penghuni yang bersangkutan.</li>
              </ul>
            </div>

          </div>

          {/* KOLOM KANAN (SIDEBAR HARGA & AKSI) */}
          <div className="lg:w-[380px] space-y-6">
            
            {/* Box Harga & Pemesanan */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Harga per bulan</p>
              <h3 className="text-3xl font-black text-slate-900 mb-6">Rp {formatRupiah(room.harga)}</h3>
              
              <div className="flex justify-between items-center border-b border-slate-200 pb-4 mb-6">
                <span className="text-sm font-semibold text-slate-500">Ketersediaan:</span>
                <span className={`text-xs font-extrabold px-3 py-1 rounded-md ${room.status === 'TERSEDIA' ? 'bg-slate-900 text-white' : 'bg-amber-100 text-amber-700'}`}>
                  {room.status}
                </span>
              </div>

              <div className="space-y-3">
                <button 
                  disabled={room.status !== 'TERSEDIA'}
                  className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                  Pesan Kamar Ini
                </button>
                <button className="w-full bg-white text-slate-900 border-2 border-slate-200 font-bold py-3.5 rounded-xl hover:border-slate-900 transition-colors">
                  Hubungi Admin
                </button>
              </div>
            </div>

            {/* Box Kontak Admin */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 border-b border-slate-200 pb-3">Kontak Admin</h3>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center text-slate-500">
                  <User size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">Pak Agus (Penjaga)</p>
                  <p className="text-slate-500 text-xs font-medium">+62 812 3456 7890</p>
                </div>
              </div>
              <button className="w-full flex items-center justify-center gap-2 bg-emerald-50 text-emerald-600 border border-emerald-200 font-bold py-3 rounded-xl hover:bg-emerald-500 hover:text-white transition-colors text-sm">
                <MessageCircle size={18} /> Chat WhatsApp
              </button>
            </div>

            {/* Box Kamar Serupa */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 border-b border-slate-200 pb-3">Kamar Serupa</h3>
              <div className="space-y-4">
                {[
                  { nomor: 'A-102', harga: 1200000, tipe: 'Standard' },
                  { nomor: 'A-103', harga: 1200000, tipe: 'Standard' }
                ].map((serupa, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 rounded-xl border border-slate-100 hover:border-blue-300 transition-colors cursor-pointer group">
                    <div>
                      <p className="font-bold text-sm text-slate-900 group-hover:text-blue-600">Kamar {serupa.nomor}</p>
                      <p className="text-xs text-slate-400 font-medium">Rp {formatRupiah(serupa.harga)}/bln</p>
                    </div>
                    <span className="text-[10px] font-bold border border-slate-900 text-slate-900 px-2 py-1 rounded">
                      {serupa.tipe}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}