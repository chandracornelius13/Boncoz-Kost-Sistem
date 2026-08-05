"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Users, BedDouble, CreditCard, 
  FileCheck, KeyRound, Megaphone, Search, Bell, User,
  Menu, X, ChevronLeft, ChevronRight, Check, X as XIcon, ImageIcon
} from 'lucide-react';

export default function VerifikasiPembayaranPage() {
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
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Penjaga Kost</p>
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
          
          <Link href="/admin/dashboard" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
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
          
          {/* MENU VERIFIKASI AKTIF */}
          <Link href="/admin/verifikasi" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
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
            <button 
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-lg"
              onClick={() => setIsMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:block">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Penjaga Kost / Verifikasi Pembayaran</p>
              <h2 className="text-xl font-extrabold text-slate-900">Verifikasi Pembayaran</h2>
            </div>
            <h2 className="md:hidden text-lg font-extrabold text-slate-900">Verifikasi</h2>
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

        {/* SCROLLABLE CONTENT - KONTEN VERIFIKASI */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          
          {/* TOMBOL KEMBALI */}
          <Link href="/admin/verifikasi" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 mb-6 transition-colors">
            <ChevronLeft size={16} /> Kembali ke Daftar
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            
            {/* KOLOM KIRI (Bukti & Komentar) */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
              
              {/* CARD: BUKTI PEMBAYARAN */}
              <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-4 border-b border-slate-100 pb-3">
                  Bukti Pembayaran
                </h3>
                
                {/* Image Placeholder */}
                <div className="w-full aspect-[4/3] md:aspect-video bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-400 mb-4 hover:bg-slate-100 transition-colors cursor-pointer relative overflow-hidden group">
                  <ImageIcon size={48} className="mb-3 opacity-50 group-hover:scale-110 transition-transform duration-300" />
                  <p className="text-sm font-medium tracking-wide">[ Preview Bukti Transfer / Screenshot ]</p>
                  <p className="text-xs font-medium mt-1 opacity-70">Klik untuk memperbesar</p>
                </div>

                <div className="text-center">
                  <p className="text-xs font-semibold text-slate-500">
                    <span className="text-slate-900">INV-2024-007</span> &nbsp;&bull;&nbsp; 
                    <span className="text-slate-900">Budi Santoso</span> &nbsp;&bull;&nbsp; 
                    Upload: 01 Jul 2024 09:15
                  </p>
                </div>
              </div>

              {/* CARD: KOMENTAR / CATATAN */}
              <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-4 border-b border-slate-100 pb-3">
                  Komentar / Catatan Verifikasi
                </h3>
                
                <textarea 
                  className="w-full border border-slate-200 rounded-lg p-4 text-sm font-medium text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none mb-5"
                  rows={4}
                  placeholder="Tambahkan catatan untuk keputusan ini..."
                ></textarea>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]">
                    <Check size={18} strokeWidth={3} /> Setujui Pembayaran
                  </button>
                  <button className="flex-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 active:scale-[0.98]">
                    <XIcon size={18} strokeWidth={3} /> Tolak
                  </button>
                </div>
              </div>

            </div>

            {/* KOLOM KANAN (Detail Informasi) */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
              
              {/* CARD: DETAIL PENGHUNI */}
              <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-4 border-b border-slate-100 pb-3">
                  Detail Penghuni
                </h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Nama</span>
                    <span className="text-sm font-bold text-slate-900 text-right">Budi Santoso</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Kamar</span>
                    <span className="text-sm font-bold text-slate-900 text-right">A-101 (Standard)</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Telepon</span>
                    <span className="text-sm font-bold text-slate-900 text-right">+62 812 3456 7890</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Email</span>
                    <span className="text-sm font-bold text-slate-900 text-right">budi@email.com</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs font-semibold text-slate-500">Status</span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded">Penghuni Aktif</span>
                  </div>
                </div>
              </div>

              {/* CARD: DETAIL INVOICE */}
              <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-4 border-b border-slate-100 pb-3">
                  Detail Invoice
                </h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Nomor Invoice</span>
                    <span className="text-sm font-bold text-slate-900 text-right">INV-2024-007</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Periode</span>
                    <span className="text-sm font-bold text-slate-900 text-right">Juli 2024</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Jumlah Tagihan</span>
                    <span className="text-sm font-bold text-slate-900 text-right">Rp 1.200.000</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Metode Bayar</span>
                    <span className="text-sm font-bold text-slate-900 text-right">Transfer Bank</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-50">
                    <span className="text-xs font-semibold text-slate-500">Tanggal Upload</span>
                    <span className="text-sm font-bold text-slate-900 text-right">01 Jul 2024</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs font-semibold text-slate-500">Nomor Rekening</span>
                    <span className="text-sm font-bold text-slate-900 text-right">1234-5678-9012 (BCA)</span>
                  </div>
                </div>
              </div>

              {/* CARD: RIWAYAT PEMBAYARAN */}
              <div className="bg-white p-5 md:p-6 border border-slate-200 rounded-xl">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-4 border-b border-slate-100 pb-3">
                  Riwayat Pembayaran Penghuni
                </h3>
                
                <table className="w-full text-left border-collapse mb-3">
                  <thead>
                    <tr className="border-b-2 border-slate-900">
                      <th className="py-2 text-[10px] font-bold text-slate-900 uppercase">Bulan</th>
                      <th className="py-2 text-[10px] font-bold text-slate-900 uppercase">Jumlah</th>
                      <th className="py-2 text-[10px] font-bold text-slate-900 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-medium text-slate-700">
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-900">Jun 2024</td>
                      <td className="py-2.5">Rp 1.200.000</td>
                      <td className="py-2.5">Lunas</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-900">Mei 2024</td>
                      <td className="py-2.5">Rp 1.200.000</td>
                      <td className="py-2.5">Lunas</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-bold text-slate-900">Apr 2024</td>
                      <td className="py-2.5">Rp 1.200.000</td>
                      <td className="py-2.5">Lunas</td>
                    </tr>
                  </tbody>
                </table>
                
                <p className="text-[10px] font-semibold text-slate-400">Rekam jejak: 6/6 bulan lunas tepat waktu</p>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}