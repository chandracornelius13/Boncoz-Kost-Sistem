"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Tambahan router untuk logout
import { 
  LayoutDashboard, Search, BedSingle, Receipt, CreditCard, 
  History, Bell, User, LogOut, Menu, X, ChevronLeft, ChevronRight,
  Wallet, FileText, MessageSquare, Info
} from 'lucide-react';

// Data Dummy Notifikasi & Riwayat (Tetap sama)
const notifications = [
  { id: 1, text: 'Tagihan Agustus 2024 telah diterbitkan.', time: '2 jam lalu', isNew: true },
  { id: 2, text: 'Pengumuman: Jadwal kerja bakti Sabtu 20 Juli.', time: '1 hari lalu', isNew: false },
  { id: 3, text: 'Pembayaran Juli 2024 berhasil dikonfirmasi.', time: '3 hari lalu', isNew: false },
  { id: 4, text: 'Perpanjangan kontrak tersedia. Silakan konfirmasi.', time: '1 minggu lalu', isNew: false },
];

const historyData = [
  { id: 1, invoice: 'INV-2024-007', month: 'Juli 2024', amount: 'Rp 1.200.000', method: 'QRIS', status: 'Lunas', date: '01 Jul 2024' },
  { id: 2, invoice: 'INV-2024-006', month: 'Juni 2024', amount: 'Rp 1.200.000', method: 'Transfer Bank', status: 'Lunas', date: '02 Jun 2024' },
  { id: 3, invoice: 'INV-2024-005', month: 'Mei 2024', amount: 'Rp 1.200.000', method: 'Virtual Account', status: 'Lunas', date: '01 Mei 2024' },
];

export default function PenghuniDashboardPage() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  // STATE BARU UNTUK DATA PENGGUNA
  const [userName, setUserName] = useState("Memuat...");
  const router = useRouter();

  // FUNGSI MENGAMBIL NAMA DARI DATABASE
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/user/me");
        const data = await res.json();
        if (res.ok && data.name) {
          setUserName(data.name);
        } else {
          setUserName("Penghuni");
        }
      } catch (error) {
        console.error("Gagal memuat data", error);
        setUserName("Penghuni");
      }
    };
    fetchUser();
  }, []);

  // FUNGSI TOMBOL LOGOUT
  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
      router.push('/'); // Kembali ke halaman awal/login setelah keluar
    } catch (error) {
      console.error("Gagal logout", error);
    }
  };

  return (
    <div className="flex h-screen bg-[#FAFAFA] overflow-hidden relative">
      
      {/* OVERLAY MOBILE */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* SIDEBAR PENGHUNI */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
        `}
      >
        <div className="h-20 flex items-center justify-between px-5 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <img src="/logo.png" alt="BonCoz Logo" className="w-10 h-10 object-contain shrink-0" />
            <div className={`transition-opacity duration-300 ${isCollapsed ? 'opacity-0 hidden lg:block' : 'opacity-100'}`}>
              <h1 className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight whitespace-nowrap">BonCoz</h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Penghuni</p>
            </div>
          </div>
          <button 
            className="lg:hidden text-slate-500 hover:text-slate-900"
            onClick={() => setIsMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="hidden lg:flex items-center justify-center pb-4 mb-2 border-b border-slate-200">
              <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="w-full flex items-center justify-center py-2 bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200 rounded-lg transition-colors"
              >
                {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
            </div>
            
            {/* MENU DASHBOARD AKTIF */}
            <Link href="/penghuni/dashboard" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
              <LayoutDashboard size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Dashboard</span>
            </Link>
            
            <Link href="/penghuni/cari-kamar" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
              <Search size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Cari Kamar</span>
            </Link>
            <Link href="/penghuni/kamar-saya" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
              <BedSingle size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Kamar Saya</span>
            </Link>
            <Link href="/penghuni/tagihan" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
              <Receipt size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Tagihan</span>
            </Link>
            <Link href="/penghuni/pembayaran" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
              <CreditCard size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Pembayaran</span>
            </Link>
            <Link href="/penghuni/riwayat" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
              <History size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Riwayat Pembayaran</span>
            </Link>
            <Link href="/penghuni/notifikasi" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
              <Bell size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Notifikasi</span>
            </Link>
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden w-full">
        
        {/* HEADER TOP BAR */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-lg"
              onClick={() => setIsMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:block">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Penghuni / Dashboard</p>
              {/* TEKS NAMA DINAMIS */}
              <h2 className="text-xl font-extrabold text-slate-900">Selamat datang, {userName}</h2>
            </div>
            {/* TEKS NAMA DINAMIS MOBILE */}
            <h2 className="md:hidden text-lg font-extrabold text-slate-900 truncate max-w-[150px]">Hai, {userName}</h2>
          </div>
          
          <div className="flex items-center gap-2 lg:gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Cari..." 
                className="pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold focus:outline-none focus:border-blue-600 focus:bg-white w-48 lg:w-64 transition-colors"
              />
            </div>
            <button className="md:hidden w-10 h-10 flex items-center justify-center text-slate-600">
              <Search size={20} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 relative shrink-0">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            
            {/* TOMBOL KELUAR (LOGOUT) BERSIH */}
            <button 
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 px-3 h-10 bg-slate-100 rounded-lg border border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors font-bold text-sm shrink-0"
              title="Keluar"
            >
              <LogOut size={18} />
              <span className="hidden sm:block">Keluar</span>
            </button>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          
          {/* STATS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-6">
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Kamar Saat Ini</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">A-101</h3>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 truncate">Lantai 1 • Gedung A</p>
            </div>
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Sewa Bulanan</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">Rp 1.200.000</h3>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 truncate">Tipe Standard</p>
            </div>
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Status Pembayaran</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">Lunas</h3>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 truncate">Juli 2024</p>
            </div>
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Jatuh Tempo</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">1 Agu 2024</h3>
              <p className="text-[10px] md:text-xs font-bold text-amber-600 truncate">15 hari lagi</p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            
            {/* AKSI CEPAT */}
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-5 border-b border-slate-100 pb-3">Aksi Cepat</h3>
              <div className="flex flex-col gap-3">
                <button className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-lg transition-colors shadow-sm">
                  <Wallet size={18} /> Bayar Sewa
                </button>
                <button className="w-full flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700 font-bold py-3.5 rounded-lg transition-colors">
                  <FileText size={18} /> Lihat Invoice
                </button>
                <button className="w-full flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700 font-bold py-3.5 rounded-lg transition-colors">
                  <MessageSquare size={18} /> Hubungi Admin
                </button>
                <button className="w-full flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700 font-bold py-3.5 rounded-lg transition-colors">
                  <Info size={18} /> Lihat Peraturan
                </button>
              </div>
            </div>

            {/* NOTIFIKASI TERBARU */}
            <div className="xl:col-span-2 bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <div className="flex justify-between items-center mb-5 border-b border-slate-100 pb-3">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest">Notifikasi Terbaru</h3>
                <Link href="/penghuni/notifikasi" className="text-xs font-bold text-slate-500 hover:text-slate-900 hover:underline underline-offset-2 transition-colors">
                  Liat Semua
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                {notifications.map((notif) => (
                  <div key={notif.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-slate-400 transition-colors group bg-white gap-2 sm:gap-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${notif.isNew ? 'bg-slate-900' : 'bg-transparent border border-slate-300'}`}></div>
                      <p className="text-sm font-bold text-slate-700 group-hover:text-slate-900 transition-colors line-clamp-2 sm:line-clamp-1">{notif.text}</p>
                    </div>
                    <span className="text-[10px] md:text-xs font-semibold text-slate-400 whitespace-nowrap ml-5 sm:ml-0">{notif.time}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIWAYAT PEMBAYARAN TERAKHIR */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="p-5 md:p-6 border-b border-slate-100 flex justify-between items-center bg-white">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest">Riwayat Pembayaran Terakhir</h3>
              <Link href="/penghuni/riwayat" className="text-xs font-bold text-slate-500 hover:text-slate-900 hover:underline underline-offset-2 transition-colors">
                Lihat Semua →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="border-b-2 border-slate-900 bg-white">
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Invoice</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Bulan</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Jumlah</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Metode</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Tanggal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {historyData.map((data) => (
                    <tr key={data.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-slate-600 font-mono">{data.invoice}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-900 whitespace-nowrap">{data.month}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-900 whitespace-nowrap">{data.amount}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-600 whitespace-nowrap">{data.method}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded-md text-[10px] md:text-xs font-bold uppercase tracking-wide bg-emerald-100 text-emerald-700">
                          {data.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-500 whitespace-nowrap">{data.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}