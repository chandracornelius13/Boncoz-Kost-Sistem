"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  BedDouble,
  CreditCard,
  FileCheck,
  KeyRound,
  Megaphone,
  Search,
  Bell,
  User,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Eye,
  Edit,
  Trash2,
  ChevronLeft as Prev,
  ChevronRight as Next,
} from "lucide-react";

export default function ManajemenPenghuni() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Data Dummy sesuai Wireframe
  const dataPenghuni = [
    { nama: "Budi Santoso", kamar: "A-101", telepon: "+62 812 3456 7890", tgl: "01 Jan 2024", status: "Aktif" },
    { nama: "Sari Dewi", kamar: "B-201", telepon: "+62 813 2345 6789", tgl: "15 Feb 2024", status: "Aktif" },
    { nama: "Rudi Hermawan", kamar: "C-301", telepon: "+62 814 3456 7890", tgl: "01 Mar 2024", status: "Aktif" },
    { nama: "Rina Kusuma", kamar: "C-302", telepon: "+62 815 4567 8901", tgl: "15 Jul 2024", status: "Proses" },
    { nama: "Dian Pratiwi", kamar: "A-105", telepon: "+62 816 5678 9012", tgl: "14 Jul 2024", status: "Verifikasi" },
    { nama: "Eko Wahyudi", kamar: "B-204", telepon: "+62 817 6789 0123", tgl: "05 Apr 2024", status: "Aktif" },
    { nama: "Hendra Yusuf", kamar: "B-203", telepon: "+62 818 7890 1234", tgl: "12 Jul 2024", status: "Selesai" },
  ];

  return (
    <div className="flex h-screen bg-[#FAFAFA] overflow-hidden relative">
      {/* OVERLAY MOBILE */}
      {isMobileOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileOpen(false)} />}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out
          ${isMobileOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0"}
          ${isCollapsed ? "lg:w-20" : "lg:w-64"}
        `}
      >
        <div className="h-20 flex items-center justify-between px-5 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <img src="/logo.png" alt="BonCoz Logo" className="w-10 h-10 object-contain shrink-0" />
            <div className={`transition-opacity duration-300 ${isCollapsed ? "opacity-0 hidden lg:block" : "opacity-100"}`}>
              <h1 className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight whitespace-nowrap">BonCoz</h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Penjaga Kost</p>
            </div>
          </div>
          <button className="lg:hidden text-slate-500 hover:text-slate-900" onClick={() => setIsMobileOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1">
          <div className="hidden lg:flex items-center justify-center pb-4 mb-2 border-b border-slate-200">
            <button onClick={() => setIsCollapsed(!isCollapsed)} className="w-full flex items-center justify-center py-2 bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200 rounded-lg transition-colors">
              {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
          </div>

          <Link
            href="/admin/dashboard"
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}
          >
            <LayoutDashboard size={20} className="shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Dashboard</span>
          </Link>
          {/* MENU PENGHUNI AKTIF */}
          <Link href="/admin/penghuni" className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
            <Users size={20} className="shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Penghuni</span>
          </Link>
          <Link href="/admin/kamar" className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <BedDouble size={20} className="shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Kamar</span>
          </Link>
          <Link
            href="/admin/verifikasi"
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}
          >
            <CreditCard size={20} className="shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Verifikasi Pembayaran</span>
          </Link>
          <Link
            href="/admin/validasi"
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}
          >
            <FileCheck size={20} className="shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Validasi RT/RW</span>
          </Link>
          <Link href="/admin/kunci" className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}>
            <KeyRound size={20} className="shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Serah Terima Kunci</span>
          </Link>
          <Link
            href="/admin/pengumuman"
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}
          >
            <Megaphone size={20} className="shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Pengumuman</span>
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden w-full">
        {/* HEADER TOP BAR */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-lg" onClick={() => setIsMobileOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden md:block">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Penjaga Kost / Penghuni</p>
              <h2 className="text-xl font-extrabold text-slate-900">Manajemen Penghuni</h2>
            </div>
            <h2 className="md:hidden text-lg font-extrabold text-slate-900">Penghuni</h2>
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
            </button>
            <button className="w-10 h-10 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-200 shrink-0">
              <User size={18} />
            </button>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {/* TOOLBAR: PENCARIAN, FILTER & TAMBAH */}
          <div className="flex flex-col md:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
              <input
                type="text"
                placeholder="Cari nama, kamar, telepon..."
                className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
              />
            </div>
            <div className="grid grid-cols-3 md:flex gap-2 w-full md:w-auto">
              <button className="flex items-center justify-center gap-1 md:gap-2 bg-white border border-slate-200 text-slate-500 font-bold py-2.5 md:py-3.5 px-1 md:px-4 rounded-xl hover:bg-slate-50 transition-colors text-[9px] md:text-sm shadow-sm">
                <Filter className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
                <span className="truncate">Filter Status</span>
              </button>
              <button className="flex items-center justify-center gap-1 md:gap-2 bg-white border border-slate-200 text-slate-500 font-bold py-2.5 md:py-3.5 px-1 md:px-4 rounded-xl hover:bg-slate-50 transition-colors text-[9px] md:text-sm shadow-sm">
                <Filter className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
                <span className="truncate">Filter Kamar</span>
              </button>
              <button className="flex items-center justify-center gap-1 md:gap-2 bg-blue-600 text-white font-bold py-2.5 md:py-3.5 px-1 md:px-5 rounded-xl hover:bg-blue-700 transition-colors text-[9px] md:text-sm shadow-sm shadow-blue-600/20">
                <Plus className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
                <span className="truncate">Tambah Penghuni</span>
              </button>
            </div>
          </div>

          {/* STATS CARDS (Responsive 2x2 grid) */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-6 mb-6">
            <div className="bg-white p-4 md:p-5 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 truncate">Total Penghuni</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900">48</h3>
            </div>
            <div className="bg-white p-4 md:p-5 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 truncate">Aktif</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900">44</h3>
            </div>
            <div className="bg-white p-4 md:p-5 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 truncate">Proses Masuk</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900">3</h3>
            </div>
            <div className="bg-white p-4 md:p-5 border border-slate-200 rounded-xl shadow-sm">
              <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 truncate">Keluar Bulan Ini</p>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900">1</h3>
            </div>
          </div>

          {/* DATA TABLE */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="border-b-2 border-slate-900">
                    <th className="py-4 px-6 text-xs font-bold text-slate-900 uppercase">Nama Penghuni</th>
                    <th className="py-4 px-6 text-xs font-bold text-slate-900 uppercase">Kamar</th>
                    <th className="py-4 px-6 text-xs font-bold text-slate-900 uppercase">Telepon</th>
                    <th className="py-4 px-6 text-xs font-bold text-slate-900 uppercase">Tgl Masuk</th>
                    <th className="py-4 px-6 text-xs font-bold text-slate-900 uppercase">Status</th>
                    <th className="py-4 px-6 text-xs font-bold text-slate-900 uppercase text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-medium text-slate-600">
                  {dataPenghuni.map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-6 font-bold text-slate-900">{row.nama}</td>
                      <td className="py-4 px-6 font-bold">{row.kamar}</td>
                      <td className="py-4 px-6 text-xs font-mono">{row.telepon}</td>
                      <td className="py-4 px-6 whitespace-nowrap">{row.tgl}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-2.5 py-1 rounded-md text-[10px] md:text-xs font-bold uppercase tracking-wide
                          ${row.status === "Aktif" ? "bg-blue-100 text-blue-700" : row.status === "Proses" ? "bg-amber-100 text-amber-700" : row.status === "Verifikasi" ? "bg-purple-100 text-purple-700" : "bg-emerald-100 text-emerald-700"}
                        `}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-center gap-2 text-xs font-bold">
                          <button className="text-slate-500 hover:text-blue-600 flex items-center gap-1 transition-colors">
                            <Eye size={14} /> Detail
                          </button>
                          <span className="text-slate-300">|</span>
                          <button className="text-slate-500 hover:text-amber-600 flex items-center gap-1 transition-colors">
                            <Edit size={14} /> Edit
                          </button>
                          <span className="text-slate-300">|</span>
                          <button className="text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors">
                            <Trash2 size={14} /> Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="p-4 border-t border-slate-100 flex justify-end items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-400 hover:bg-slate-50 hover:text-slate-600">
                <Prev size={14} />
              </button>
              <button className="w-8 h-8 flex items-center justify-center border border-slate-900 bg-slate-900 text-white rounded font-bold text-xs">1</button>
              <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-600 font-bold text-xs hover:bg-slate-50">2</button>
              <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-600 font-bold text-xs hover:bg-slate-50">3</button>
              <span className="px-1 text-slate-400">...</span>
              <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-600 font-bold text-xs hover:bg-slate-50">8</button>
              <button className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded text-slate-400 hover:bg-slate-50 hover:text-slate-600">
                <Next size={14} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
