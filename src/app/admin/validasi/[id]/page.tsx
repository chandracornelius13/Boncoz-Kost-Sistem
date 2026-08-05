"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, Users, BedDouble, CreditCard, 
  FileCheck, KeyRound, Megaphone, Search, Bell, User,
  Menu, X, ChevronLeft, ChevronRight, Check, X as XIcon, ImageIcon
} from 'lucide-react';

export default function DetailValidasiPage() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#FAFAFA] overflow-hidden relative">
      {isMobileOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileOpen(false)} />}

      {/* SIDEBAR */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out ${isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'} ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}`}>
        <div className="h-20 flex items-center justify-between px-5 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <img src="/logo.png" alt="BonCoz Logo" className="w-10 h-10 object-contain shrink-0" />
            <div className={`transition-opacity duration-300 ${isCollapsed ? 'opacity-0 hidden lg:block' : 'opacity-100'}`}>
              <h1 className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight whitespace-nowrap">BonCoz</h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Penjaga Kost</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 flex flex-col justify-between">
          <div className="space-y-1">
            {/* Tombol Collapse */}
            <div className="hidden lg:flex items-center justify-center pb-4 mb-2 border-b border-slate-200">
              <button 
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="w-full flex items-center justify-center py-2 bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200 rounded-lg transition-colors"
              >
                {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
            </div>
            
            {/* Daftar Menu Atas */}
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
            <Link href="/admin/verifikasi" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
              <CreditCard size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Verifikasi Pembayaran</span>
            </Link>
            
            {/* MENU VALIDASI AKTIF */}
            <Link href="/admin/validasi" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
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
          </div>

          {/* Menu Bawah: Profil & Keluar */}
          <div className="mt-8 pt-4 border-t border-slate-200 space-y-1">
            <Link href="/admin/profil" className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
              <User size={20} className="shrink-0" /> 
              <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? 'hidden' : 'block'}`}>Profil</span>
            </Link>
          </div>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden w-full">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-lg" onClick={() => setIsMobileOpen(true)}><Menu size={24} /></button>
            <div className="hidden md:block">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Validasi RT/RW / Detail</p>
              <h2 className="text-xl font-extrabold text-slate-900">Detail Pengajuan</h2>
            </div>
          </div>
          <div className="w-10 h-10 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 shrink-0"><User size={18} /></div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-4xl mx-auto">
            
            {/* TOMBOL KEMBALI */}
            <Link href="/admin/validasi" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 mb-6 transition-colors group">
              <div className="p-1 rounded-md border border-slate-200 group-hover:border-slate-400"><ChevronLeft size={16} /></div> 
              Kembali ke Daftar Validasi
            </Link>

            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              
              {/* Header Detail */}
              <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-1">Rina Kusuma</h3>
                  <p className="text-sm font-medium text-slate-500">Kamar C-302 (VIP) &nbsp;&bull;&nbsp; Menunggu Validasi</p>
                </div>
                <span className="border border-amber-200 bg-amber-50 text-amber-700 px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider text-center">Pending</span>
              </div>

              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {/* Data Teks */}
                <div className="space-y-4">
                  <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-100 pb-3">Informasi Personal</h4>
                  
                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-50">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</span>
                    <span className="text-sm font-bold text-slate-900">rina@email.com</span>
                  </div>
                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-50">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">No. Telepon / WA</span>
                    <span className="text-sm font-bold text-slate-900">+62 815 4567 8901</span>
                  </div>
                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-50">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pekerjaan</span>
                    <span className="text-sm font-bold text-slate-900">Karyawan Swasta</span>
                  </div>
                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-50">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nomor KTP</span>
                    <span className="text-sm font-bold text-slate-900 font-mono">3271234567890001</span>
                  </div>
                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-50">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Alamat Sesuai KTP</span>
                    <span className="text-sm font-bold text-slate-900">Jl. Anggrek No. 5, RT 02 / RW 04, Surabaya, Jawa Timur</span>
                  </div>
                </div>

                {/* Dokumen & Aksi */}
                <div className="flex flex-col gap-6">
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest mb-4 border-b border-slate-100 pb-3">Dokumen KTP</h4>
                    <div className="w-full aspect-[1.6/1] bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer relative overflow-hidden group">
                      <ImageIcon size={48} className="mb-3 opacity-40 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-sm font-bold tracking-wide">[ Preview Foto KTP ]</p>
                      <p className="text-[10px] font-semibold mt-2 uppercase tracking-wider">Klik untuk Zoom</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-wider">Keputusan Admin:</p>
                    <textarea 
                      className="w-full border border-slate-200 rounded-lg p-3 text-sm font-medium text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none mb-4 bg-white"
                      rows={3}
                      placeholder="Catatan (Opsional, misal: Foto KTP buram)"
                    ></textarea>

                    <div className="flex flex-col gap-2">
                      <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]">
                        <Check size={18} strokeWidth={3} /> Setujui Dokumen
                      </button>
                      <button className="w-full bg-white hover:bg-red-50 text-red-600 border border-slate-200 hover:border-red-200 font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 active:scale-[0.98]">
                        <XIcon size={18} strokeWidth={3} /> Tolak Pengajuan
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}