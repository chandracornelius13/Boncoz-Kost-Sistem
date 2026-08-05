"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Wallet, Activity, FileText, Settings, 
  Menu, X, ChevronLeft, ChevronRight, Search, Bell, User
} from 'lucide-react';

// Data dummy untuk tabel monitoring pembayaran
const paymentData = [
  { id: 1, name: 'Budi Santoso', room: 'A-101', invoice: 'INV-007', amount: 'Rp 1.200.000', status: 'Lunas', dueDate: '01 Jul' },
  { id: 2, name: 'Sari Dewi', room: 'B-201', invoice: 'INV-007', amount: 'Rp 1.800.000', status: 'Lunas', dueDate: '01 Jul' },
  { id: 3, name: 'Rudi Hermawan', room: 'C-301', invoice: 'INV-007', amount: 'Rp 2.500.000', status: 'Terlambat', dueDate: '01 Jul' },
  { id: 4, name: 'Eko Wahyudi', room: 'B-204', invoice: 'INV-007', amount: 'Rp 1.800.000', status: 'Lunas', dueDate: '01 Jul' },
  { id: 5, name: 'Rina Kusuma', room: 'C-302', invoice: 'INV-007', amount: 'Rp 2.500.000', status: 'Belum Bayar', dueDate: '01 Jul' },
  { id: 6, name: 'Dian Pratiwi', room: 'A-105', invoice: 'INV-007', amount: 'Rp 1.200.000', status: 'Proses', dueDate: '01 Jul' },
  { id: 7, name: 'Ahmad Fauzi', room: 'A-106', invoice: 'INV-007', amount: 'Rp 1.200.000', status: 'Lunas', dueDate: '01 Jul' },
  { id: 8, name: 'Dewi Ratna', room: 'B-205', invoice: 'INV-007', amount: 'Rp 1.800.000', status: 'Terlambat', dueDate: '01 Jul' },
];

export default function MonitoringPembayaranPage() {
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

      {/* SIDEBAR OWNER (Tanpa Profil & Keluar, sesuai aturan sebelumnya) */}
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
          
          <Link href="/owner/dashboard" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <LayoutDashboard size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Dashboard</span>
          </Link>
          <Link href="/owner/pendapatan" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <Wallet size={20} className="shrink-0" /> 
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Rekap Pendapatan</span>
          </Link>

          {/* MENU MONITORING PEMBAYARAN AKTIF */}
          <Link href="/owner/pembayaran" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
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
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Pemilik / Monitoring Pembayaran</p>
              <h2 className="text-xl font-extrabold text-slate-900">Monitoring Pembayaran</h2>
            </div>
            <h2 className="md:hidden text-lg font-extrabold text-slate-900">Monitoring</h2>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6">
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Sudah Bayar</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">39</h3>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 truncate">dari 42 penghuni aktif</p>
            </div>
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Belum Bayar</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">3</h3>
              <p className="text-[10px] md:text-xs font-bold text-amber-600 truncate">Perlu tindak lanjut</p>
            </div>
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Terlambat (&gt;3 Hari)</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">2</h3>
              <p className="text-[10px] md:text-xs font-bold text-red-500 truncate">Denda berlaku</p>
            </div>
          </div>

          {/* TOOLBAR: SEARCH & FILTERS */}
          <div className="flex flex-col xl:flex-row justify-between items-center gap-4 mb-6">
            <div className="relative w-full xl:w-[400px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Cari nama penghuni, kamar..." 
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
              <select className="flex-1 xl:flex-none border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:border-blue-500 shadow-sm">
                <option>Status: Semua</option>
                <option>Status: Lunas</option>
                <option>Status: Proses</option>
                <option>Status: Belum Bayar</option>
                <option>Status: Terlambat</option>
              </select>
              <select className="flex-1 xl:flex-none border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:border-blue-500 shadow-sm">
                <option>Bulan: Juli 2024</option>
                <option>Bulan: Juni 2024</option>
              </select>
              <select className="flex-1 xl:flex-none border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:border-blue-500 shadow-sm">
                <option>Tipe Kamar</option>
                <option>Standard</option>
                <option>Deluxe</option>
                <option>VIP</option>
              </select>
            </div>
          </div>

          {/* TABLE SECTION */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="border-b-2 border-slate-900 bg-white">
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Penghuni</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Kamar</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Invoice</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Jumlah</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Jatuh Tempo</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paymentData.map((data) => (
                    <tr key={data.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-bold text-slate-900 whitespace-nowrap">{data.name}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-600">{data.room}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-500 font-mono">{data.invoice}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-700 whitespace-nowrap">{data.amount}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] md:text-xs font-bold uppercase tracking-wide
                          ${data.status === 'Lunas' ? 'bg-emerald-100 text-emerald-700' : 
                            data.status === 'Terlambat' ? 'bg-red-100 text-red-700' : 
                            data.status === 'Belum Bayar' ? 'bg-amber-100 text-amber-700' :
                            'bg-blue-100 text-blue-700' // Proses
                          }`}>
                          {data.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-600 whitespace-nowrap">{data.dueDate}</td>
                      <td className="px-6 py-4 text-sm font-bold">
                        <button className="text-slate-500 hover:text-slate-900 transition-colors underline underline-offset-2">Detail</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="border-t border-slate-200 px-6 py-4 flex justify-end bg-white">
              <div className="flex items-center gap-1">
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-600 hover:bg-slate-50 font-bold transition-colors">←</button>
                <button className="w-8 h-8 flex items-center justify-center bg-slate-900 text-white rounded font-bold shadow-sm">1</button>
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-600 hover:bg-slate-50 font-bold transition-colors">2</button>
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-600 hover:bg-slate-50 font-bold transition-colors">3</button>
                <span className="px-1 text-slate-400 font-bold">...</span>
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-600 hover:bg-slate-50 font-bold transition-colors">8</button>
                <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-600 hover:bg-slate-50 font-bold transition-colors">→</button>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}