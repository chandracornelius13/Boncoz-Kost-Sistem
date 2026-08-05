"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Wallet, Activity, FileText, Settings, 
  Menu, X, ChevronLeft, ChevronRight, Search, Bell, User, Download
} from 'lucide-react';

export default function OwnerDashboardPage() {
  // State untuk Sidebar
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#FAFAFA] overflow-hidden relative">
      
      {/* OVERLAY MOBILE */}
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
        <div className="h-20 flex items-center justify-between px-5 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <img src="/logo.png" alt="BonCoz Logo" className="w-10 h-10 object-contain shrink-0" />
            <div className={`transition-opacity duration-300 ${isCollapsed ? 'opacity-0 hidden lg:block' : 'opacity-100'}`}>
              <h1 className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight whitespace-nowrap">BonCoz</h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Pemilik</p>
            </div>
          </div>
          <button 
            className="lg:hidden text-slate-500 hover:text-slate-900"
            onClick={() => setIsMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1">
          <div className="hidden lg:flex items-center justify-center pb-4 mb-2 border-b border-slate-200">
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-full flex items-center justify-center py-2 bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200 rounded-lg transition-colors"
            >
              {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
          </div>
          
          {/* MENU DASHBOARD AKTIF */}
          <Link href="/owner/dashboard" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
            <LayoutDashboard size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Dashboard</span>
          </Link>
          
          <Link href="/owner/pendapatan" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <Wallet size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Rekap Pendapatan</span>
          </Link>
          <Link href="/owner/pembayaran" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <Activity size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Monitoring Pembayaran</span>
          </Link>
          <Link href="/owner/laporan" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <FileText size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Laporan</span>
          </Link>
          <Link href="/owner/pengaturan" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <Settings size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Pengaturan</span>
          </Link>
          {/* Menu Profil & Keluar telah dihapus sesuai permintaan */}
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
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Pemilik / Dashboard</p>
              <h2 className="text-xl font-extrabold text-slate-900">Dashboard Owner</h2>
            </div>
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
          
          {/* STATS CARDS */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-6">
            <div className="bg-white p-4 md:p-6 border border-slate-200 rounded-xl">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Pendapatan Juli 2024</p>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1">Rp 52,8jt</h3>
              <p className="text-[10px] md:text-xs font-bold text-emerald-500 truncate">+8% dari bulan lalu</p>
            </div>
            <div className="bg-white p-4 md:p-6 border border-slate-200 rounded-xl">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Tingkat Hunian</p>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1">84%</h3>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 truncate">42 dari 50 kamar</p>
            </div>
            <div className="bg-white p-4 md:p-6 border border-slate-200 rounded-xl">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Pembayaran Terlambat</p>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1">3</h3>
              <p className="text-[10px] md:text-xs font-bold text-amber-600 truncate">Penghuni bulan ini</p>
            </div>
            <div className="bg-white p-4 md:p-6 border border-slate-200 rounded-xl">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Kamar Tersedia</p>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1">8</h3>
              <p className="text-[10px] md:text-xs font-bold text-blue-500 truncate">Siap disewakan</p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            {/* GRAFIK PENDAPATAN */}
            <div className="xl:col-span-2 bg-white p-5 md:p-6 border border-slate-200 rounded-xl flex flex-col">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-100 pb-3">Grafik Pendapatan - Jan s.d. Jul 2024</h3>
              <div className="flex-1 flex items-end gap-2 h-48 md:h-64 mt-auto pb-6 border-b border-slate-100 overflow-x-auto min-w-[300px]">
                {/* Dummy Chart Bar */}
                {[45, 60, 50, 75, 65, 85, 70].map((height, i) => (
                  <div key={i} className="flex-1 bg-slate-200 hover:bg-slate-900 transition-colors rounded-t group relative cursor-pointer" style={{ height: `${height}%`, minWidth: '30px' }}>
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded z-10 hidden md:block whitespace-nowrap">
                      Rp {height},0 jt
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-center text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mt-4">Pendapatan Bulanan (Rp Juta)</p>
            </div>

            {/* DISTRIBUSI TIPE KAMAR */}
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-100 pb-3">Distribusi Tipe Kamar</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-end mb-1">
                    <p className="text-sm font-bold text-slate-900">Standard <span className="text-slate-500 text-xs">(20 kamar)</span></p>
                    <span className="text-xs font-bold text-slate-900">90%</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-400 mb-2">18 terisi</p>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-slate-900 h-full rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-1">
                    <p className="text-sm font-bold text-slate-900">Deluxe <span className="text-slate-500 text-xs">(18 kamar)</span></p>
                    <span className="text-xs font-bold text-slate-900">89%</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-400 mb-2">16 terisi</p>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-slate-900 h-full rounded-full" style={{ width: '89%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-1">
                    <p className="text-sm font-bold text-slate-900">VIP <span className="text-slate-500 text-xs">(12 kamar)</span></p>
                    <span className="text-xs font-bold text-slate-900">67%</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-400 mb-2">8 terisi</p>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-slate-900 h-full rounded-full" style={{ width: '67%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            {/* TRANSAKSI TERBARU */}
            <div className="xl:col-span-2 bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
              <div className="flex justify-between items-center mb-5 border-b border-slate-100 pb-3">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest">Transaksi Terbaru</h3>
                <Link href="#" className="text-xs font-bold text-slate-500 hover:text-slate-900 hover:underline underline-offset-2 transition-colors">Lihat Semua</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[500px]">
                  <thead>
                    <tr className="border-b-2 border-slate-900">
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Penghuni</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Kamar</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Jumlah</th>
                      <th className="py-3 text-xs font-bold text-slate-900 uppercase">Tanggal</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium text-slate-600">
                    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 pr-4 font-bold text-slate-900 whitespace-nowrap">Budi Santoso</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-500">A-101</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-900 whitespace-nowrap">Rp 1.200.000</td>
                      <td className="py-3.5 whitespace-nowrap">01 Jul</td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 pr-4 font-bold text-slate-900 whitespace-nowrap">Sari Dewi</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-500">B-201</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-900 whitespace-nowrap">Rp 1.800.000</td>
                      <td className="py-3.5 whitespace-nowrap">02 Jul</td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 pr-4 font-bold text-slate-900 whitespace-nowrap">Rudi Hermawan</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-500">C-301</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-900 whitespace-nowrap">Rp 2.500.000</td>
                      <td className="py-3.5 whitespace-nowrap">01 Jul</td>
                    </tr>
                    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 pr-4 font-bold text-slate-900 whitespace-nowrap">Eko Wahyudi</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-500">B-204</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-900 whitespace-nowrap">Rp 1.800.000</td>
                      <td className="py-3.5 whitespace-nowrap">01 Jul</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* LAPORAN BULANAN TERSEDIA */}
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-5 border-b border-slate-100 pb-3">Laporan Bulanan Tersedia</h3>
              
              <div className="space-y-3">
                {[
                  'Laporan Juli 2024',
                  'Laporan Juni 2024',
                  'Laporan Mei 2024',
                  'Laporan Q2 2024 (Apr-Jun)'
                ].map((laporan, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-slate-400 hover:shadow-sm transition-all group">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{laporan}</span>
                    <button className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-600 border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-50 hover:text-slate-900 transition-colors">
                      <Download size={14} /> <span className="hidden sm:inline">Unduh PDF</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}