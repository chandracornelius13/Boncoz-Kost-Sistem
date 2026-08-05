"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Users, BedDouble, CreditCard, 
  FileCheck, KeyRound, Megaphone, Search, Bell, User,
  Menu, X, ChevronLeft, ChevronRight
} from 'lucide-react';

export default function AdminDashboard() {
  // State untuk Sidebar Desktop (Minimize/Expand)
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // State untuk Sidebar Mobile (Open/Close)
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#FAFAFA] overflow-hidden relative">
      
      {/* OVERLAY MOBILE (Gelap saat sidebar mobile terbuka) */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
        `}
      >
        {/* Logo & Profil Panel */}
        <div className="h-20 flex items-center justify-between px-5 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <img src="/logo.png" alt="BonCoz Logo" className="w-10 h-10 object-contain shrink-0" />
            <div className={`transition-opacity duration-300 ${isCollapsed ? 'opacity-0 hidden lg:block' : 'opacity-100'}`}>
              <h1 className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight whitespace-nowrap">BonCoz</h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Penjaga Kost</p>
            </div>
          </div>
          {/* Tombol Close Sidebar Mobile */}
          <button 
            className="lg:hidden text-slate-500 hover:text-slate-900"
            onClick={() => setIsMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu Navigasi */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1">
            {/* Tombol Minimize Sidebar (Hanya Desktop) */}
        <div className="hidden lg:flex items-center justify-center pb-4 mb-2 border-b border-slate-200">
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full flex items-center justify-center py-2 bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200 rounded-lg transition-colors"
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
          <Link href="/admin/dashboard" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
            <LayoutDashboard size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Dashboard</span>
          </Link>
          <Link href="/admin/penghuni" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <Users size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Penghuni</span>
          </Link>
          <Link href="/admin/kamar" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <BedDouble size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Kamar</span>
          </Link>
          <Link href="/admin/verifikasi" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <CreditCard size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Verifikasi Pembayaran</span>
          </Link>
          <Link href="/admin/validasi" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <FileCheck size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Validasi RT/RW</span>
          </Link>
          <Link href="/admin/kunci" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <KeyRound size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Serah Terima Kunci</span>
          </Link>
          <Link href="/admin/pengumuman" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <Megaphone size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Pengumuman</span>
          </Link>
        </nav>

        
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden w-full">
        
        {/* HEADER TOP BAR */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            {/* Tombol Hamburger Mobile */}
            <button 
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-lg"
              onClick={() => setIsMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:block">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Penjaga Kost / Dashboard</p>
              <h2 className="text-xl font-extrabold text-slate-900">Dashboard Admin</h2>
            </div>
            {/* Judul khusus mobile */}
            <h2 className="md:hidden text-lg font-extrabold text-slate-900">Dashboard</h2>
          </div>
          
          <div className="flex items-center gap-2 lg:gap-6">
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
            <button className="w-10 h-10 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-200 shrink-0">
              <User size={18} />
            </button>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          
          {/* BARIS 1: STATS CARDS */}
          {/* <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-6">
            <div className="bg-white p-5 border border-slate-200 rounded-xl">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Total Penghuni</p>
              <h3 className="text-3xl font-black text-slate-900 mb-1">48</h3>
              <p className="text-xs font-semibold text-emerald-600">+2 penghuni bulan ini</p>
            </div>
            <div className="bg-white p-5 border border-slate-200 rounded-xl">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Tingkat Hunian</p>
              <h3 className="text-3xl font-black text-slate-900 mb-1">42 <span className="text-lg text-slate-400 font-bold">/ 50</span></h3>
              <p className="text-xs font-semibold text-slate-500">84% terisi</p>
            </div>
            <div className="bg-white p-5 border border-slate-200 rounded-xl">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Menunggu Verifikasi</p>
              <h3 className="text-3xl font-black text-slate-900 mb-1">5</h3>
              <p className="text-xs font-semibold text-amber-600">Bukti pembayaran</p>
            </div>
            <div className="bg-white p-5 border border-slate-200 rounded-xl">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Validasi RT/RW</p>
              <h3 className="text-3xl font-black text-slate-900 mb-1">3</h3>
              <p className="text-xs font-semibold text-red-600">Perlu tindak lanjut</p>
            </div>
          </div> */}

          {/* BARIS 1: STATS CARDS */}
          {/* Diubah menjadi grid 2 kolom untuk mobile, 4 kolom untuk desktop */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-6 mb-6">
            
            <div className="bg-white p-3 md:p-5 border border-slate-200 rounded-xl">
              <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 md:mb-2 truncate">Total Penghuni</p>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1">48</h3>
              <p className="text-[10px] md:text-xs font-semibold text-emerald-600 truncate">+2 bulan ini</p>
            </div>
            
            <div className="bg-white p-3 md:p-5 border border-slate-200 rounded-xl">
              <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 md:mb-2 truncate">Tingkat Hunian</p>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1">42 <span className="text-sm md:text-lg text-slate-400 font-bold">/ 50</span></h3>
              <p className="text-[10px] md:text-xs font-semibold text-slate-500 truncate">84% terisi</p>
            </div>
            
            <div className="bg-white p-3 md:p-5 border border-slate-200 rounded-xl">
              <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 md:mb-2 truncate">Menunggu Verif</p>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1">5</h3>
              <p className="text-[10px] md:text-xs font-semibold text-amber-600 truncate">Bukti bayar</p>
            </div>
            
            <div className="bg-white p-3 md:p-5 border border-slate-200 rounded-xl">
              <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 md:mb-2 truncate">Validasi RT/RW</p>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1">3</h3>
              <p className="text-[10px] md:text-xs font-semibold text-red-600 truncate">Tindak lanjut</p>
            </div>
            
          </div>

          {/* BARIS 2: GRAFIK (Lebar Penuh karena Aksi Cepat Dihapus) */}
          <div className="bg-white p-4 lg:p-6 border border-slate-200 rounded-xl flex flex-col mb-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-6 border-b border-slate-100 pb-3">Grafik Tingkat Hunian - Jan s.d. Jul 2024</h3>
            {/* Dummy Chart Bar */}
            <div className="flex-1 flex items-end gap-1 md:gap-2 h-48 mt-auto pb-6 border-b border-slate-200 overflow-x-auto min-w-[500px] lg:min-w-0">
              {[40, 65, 45, 75, 55, 45, 80, 50, 45, 60, 50, 40].map((height, i) => (
                <div key={i} className="flex-1 bg-slate-200 hover:bg-blue-600 transition-colors rounded-t-sm relative group cursor-pointer" style={{ height: `${height}%` }}>
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded z-10 hidden md:block">
                    {height}%
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-4">Tingkat Hunian per Bulan (%)</p>
          </div>

          {/* BARIS 3: TABEL */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            
            {/* Tabel Pendaftaran Terbaru */}
            <div className="bg-white p-4 lg:p-6 border border-slate-200 rounded-xl">
              <div className="flex justify-between items-center mb-5 border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Pendaftaran Terbaru</h3>
                <Link href="#" className="text-xs font-bold text-blue-600 hover:underline underline-offset-2">Lihat Semua</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[400px]">
                  <thead>
                    <tr className="border-b-2 border-slate-900">
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Nama</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Kamar</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Tanggal</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium text-slate-600">
                    <tr className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 pr-4 font-bold text-slate-900 whitespace-nowrap">Rina Kusuma</td>
                      <td className="py-3 pr-4">C-302</td>
                      <td className="py-3 pr-4 whitespace-nowrap">15 Jul 2024</td>
                      <td className="py-3"><span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-[10px] md:text-xs font-bold uppercase">Proses</span></td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 pr-4 font-bold text-slate-900 whitespace-nowrap">Dian Pratiwi</td>
                      <td className="py-3 pr-4">A-105</td>
                      <td className="py-3 pr-4 whitespace-nowrap">14 Jul 2024</td>
                      <td className="py-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-[10px] md:text-xs font-bold uppercase">Verifikasi</span></td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 pr-4 font-bold text-slate-900 whitespace-nowrap">Hendra Yusuf</td>
                      <td className="py-3 pr-4">B-203</td>
                      <td className="py-3 pr-4 whitespace-nowrap">12 Jul 2024</td>
                      <td className="py-3"><span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-[10px] md:text-xs font-bold uppercase">Selesai</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tabel Pembayaran */}
            <div className="bg-white p-4 lg:p-6 border border-slate-200 rounded-xl">
              <div className="flex justify-between items-center mb-5 border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Pembayaran Konfirmasi</h3>
                <Link href="#" className="text-xs font-bold text-blue-600 hover:underline underline-offset-2">Lihat Semua</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[500px]">
                  <thead>
                    <tr className="border-b-2 border-slate-900">
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Penghuni</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Invoice</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Jumlah</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium text-slate-600">
                    {[
                      { nama: 'Budi Santoso', inv: 'INV-2024-007', jumlah: '1.200.000' },
                      { nama: 'Sari Dewi', inv: 'INV-2024-008', jumlah: '1.800.000' },
                      { nama: 'Rudi Hermawan', inv: 'INV-2024-009', jumlah: '2.500.000' },
                      { nama: 'Eko Wahyudi', inv: 'INV-2024-010', jumlah: '1.800.000' }
                    ].map((row, idx) => (
                      <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 pr-4 font-bold text-slate-900 whitespace-nowrap">{row.nama}</td>
                        <td className="py-3 pr-4 text-xs font-mono">{row.inv}</td>
                        <td className="py-3 pr-4 font-bold whitespace-nowrap">Rp {row.jumlah}</td>
                        <td className="py-3 text-right">
                          <button className="text-[11px] font-bold bg-slate-900 text-white px-3 py-1.5 rounded-md hover:bg-blue-600 transition-colors uppercase tracking-wide">Verifikasi</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}