"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Wallet, Activity, FileText, Settings, 
  Menu, X, ChevronLeft, ChevronRight, Search, Bell, User, FileDown, FileSpreadsheet
} from 'lucide-react';

export default function RekapPendapatanPage() {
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

      {/* SIDEBAR OWNER */}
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
          
          {/* MENU REKAP PENDAPATAN AKTIF */}
          <Link href="/owner/pendapatan" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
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
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Pemilik / Rekap Pendapatan</p>
              <h2 className="text-xl font-extrabold text-slate-900">Rekap Pendapatan</h2>
            </div>
            <h2 className="md:hidden text-lg font-extrabold text-slate-900">Pendapatan</h2>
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
          
          {/* TOOLBAR FILTER & EXPORT */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <select className="border border-slate-200 text-slate-600 text-sm font-bold rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:border-blue-500">
                <option>Bulan: Juli</option>
                <option>Bulan: Juni</option>
                <option>Bulan: Mei</option>
              </select>
              <select className="border border-slate-200 text-slate-600 text-sm font-bold rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:border-blue-500">
                <option>Tahun: 2024</option>
                <option>Tahun: 2023</option>
              </select>
              <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-colors shadow-sm">
                Terapkan
              </button>
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold px-4 py-2.5 rounded-lg transition-colors">
                <FileDown size={16} /> Export PDF
              </button>
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold px-4 py-2.5 rounded-lg transition-colors">
                <FileSpreadsheet size={16} /> Export Excel
              </button>
            </div>
          </div>

          {/* STATS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6">
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Total Pendapatan</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">Rp 52.800.000</h3>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 truncate">Juli 2024</p>
            </div>
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Kamar Terisi</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">42 kamar</h3>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 truncate">84% hunian</p>
            </div>
            <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
              <p className="text-[10px] md:text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 truncate">Rata-rata per kamar</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">Rp 1.566.667</h3>
              <p className="text-[10px] md:text-xs font-bold text-slate-500 truncate">per bulan</p>
            </div>
          </div>

          {/* GRAFIK PENDAPATAN PER BULAN */}
          <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl mb-6">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-100 pb-3">Grafik Pendapatan Per Bulan</h3>
            
            <div className="flex-1 flex items-end gap-2 md:gap-4 h-56 md:h-72 pb-6 border-b border-slate-100 overflow-x-auto min-w-[500px] lg:min-w-0">
              {/* Dummy Chart Bar */}
              {[35, 55, 45, 80, 60, 75, 40, 65, 85, 60, 45].map((height, i) => (
                <div key={i} className="flex-1 bg-slate-200 hover:bg-slate-900 transition-colors rounded-t group relative cursor-pointer" style={{ height: `${height}%`, minWidth: '40px' }}>
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded z-10 hidden md:block whitespace-nowrap">
                    Rp {height},0 jt
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-[10px] md:text-xs font-bold text-slate-400 mt-4">Bar Chart: Pendapatan Jan-Jul 2024 (Rp)</p>
          </div>

          {/* TABLE SECTION */}
          <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl overflow-hidden">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-5 border-b border-slate-100 pb-3">Rincian Pendapatan Per Tipe Kamar - Juli 2024</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b-2 border-slate-900">
                    <th className="py-4 pr-4 text-xs font-bold text-slate-900 uppercase">Tipe Kamar</th>
                    <th className="py-4 pr-4 text-xs font-bold text-slate-900 uppercase">Jml Kamar</th>
                    <th className="py-4 pr-4 text-xs font-bold text-slate-900 uppercase">Terisi</th>
                    <th className="py-4 pr-4 text-xs font-bold text-slate-900 uppercase">Harga/Bulan</th>
                    <th className="py-4 pr-4 text-xs font-bold text-slate-900 uppercase">Total Pendapatan</th>
                    <th className="py-4 text-xs font-bold text-slate-900 uppercase">% Kontribusi</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-slate-600 divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 pr-4 font-bold text-slate-900">Standard</td>
                    <td className="py-4 pr-4">20</td>
                    <td className="py-4 pr-4">18</td>
                    <td className="py-4 pr-4">Rp 1.200.000</td>
                    <td className="py-4 pr-4 font-bold text-slate-700">Rp 21.600.000</td>
                    <td className="py-4">40.9%</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 pr-4 font-bold text-slate-900">Deluxe</td>
                    <td className="py-4 pr-4">18</td>
                    <td className="py-4 pr-4">16</td>
                    <td className="py-4 pr-4">Rp 1.800.000</td>
                    <td className="py-4 pr-4 font-bold text-slate-700">Rp 28.800.000</td>
                    <td className="py-4">54.5%</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 pr-4 font-bold text-slate-900">VIP</td>
                    <td className="py-4 pr-4">12</td>
                    <td className="py-4 pr-4">8</td>
                    <td className="py-4 pr-4">Rp 2.500.000</td>
                    <td className="py-4 pr-4 font-bold text-slate-700">Rp 20.000.000</td>
                    <td className="py-4">37.9%</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-slate-900 bg-slate-50">
                    <td className="py-4 pr-4 font-black text-slate-900 uppercase text-xs tracking-widest">TOTAL</td>
                    <td className="py-4 pr-4 font-bold text-slate-900">50</td>
                    <td className="py-4 pr-4 font-bold text-slate-900">42</td>
                    <td className="py-4 pr-4 font-bold text-slate-900">-</td>
                    <td className="py-4 pr-4 font-black text-slate-900">Rp 70.400.000</td>
                    <td className="py-4 font-black text-slate-900">100%</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="text-[10px] font-bold text-slate-400 mt-4">* Angka berdasarkan kamar yang terisi pada bulan Juli 2024</p>
          </div>

        </div>
      </main>
    </div>
  );
}