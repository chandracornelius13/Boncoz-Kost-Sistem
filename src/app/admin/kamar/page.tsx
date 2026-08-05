"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { LayoutDashboard, Users, BedDouble, CreditCard, FileCheck, KeyRound, Megaphone, Search, Bell, User, Menu, X, ChevronLeft, ChevronRight, Building, Upload, Save, Edit2, Trash2 } from "lucide-react";

export default function KamarPage() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // --- STATE UNTUK DATA KAMAR ---
  const [rooms, setRooms] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // --- STATE UNTUK MODAL POPUP ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null); // Menyimpan ID kamar jika sedang diedit

  const [formData, setFormData] = useState({
    nomor_kamar: "",
    tipe: "Standard",
    harga: "",
    status: "TERSEDIA",
    fasilitas: "",
  });

  // --- FUNGSI AMBIL DATA DARI DATABASE ---
  const fetchRooms = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/rooms");
      const data = await response.json();
      if (response.ok) {
        setRooms(data);
      }
    } catch (error) {
      console.error("Gagal mengambil data kamar:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Panggil fetchRooms saat halaman pertama kali dimuat
  useEffect(() => {
    fetchRooms();
  }, []);

  // --- FUNGSI UNTUK MODAL & FORM ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null); // Reset status edit
    setFormData({ nomor_kamar: "", tipe: "Standard", harga: "", status: "TERSEDIA", fasilitas: "" });
  };

  // Fungsi ketika tombol Edit ditekan
  const handleEditClick = (room: any) => {
    setEditingId(room.id);
    setFormData({
      nomor_kamar: room.nomor_kamar,
      tipe: room.tipe,
      harga: room.harga.toString(),
      status: room.status,
      fasilitas: room.fasilitas || "",
    });
    setIsModalOpen(true);
  };

  // Fungsi ketika tombol Hapus ditekan
  const handleDeleteClick = async (id: string, nomor_kamar: string) => {
    // Memunculkan popup konfirmasi bawaan browser
    const isConfirmed = window.confirm(`Apakah kamu yakin ingin menghapus kamar ${nomor_kamar}? Data yang dihapus tidak bisa dikembalikan.`);

    if (!isConfirmed) return; // Batalkan jika user klik Cancel

    try {
      const response = await fetch(`/api/rooms?id=${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (response.ok) {
        alert(`Berhasil! Kamar ${nomor_kamar} telah dihapus.`);
        fetchRooms(); // Langsung refresh tabel secara otomatis
      } else {
        alert("Gagal menghapus: " + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat menghubungi server.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Tentukan metode dan URL berdasarkan apakah kita sedang mengedit atau menambah
      const method = editingId ? "PUT" : "POST";
      const bodyData = editingId ? { ...formData, id: editingId } : formData;

      const response = await fetch("/api/rooms", {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      const result = await response.json();

      if (response.ok) {
        alert(`Berhasil! Kamar ${formData.nomor_kamar} telah ${editingId ? "diperbarui" : "ditambahkan"}.`);
        handleCloseModal();
        fetchRooms(); // Refresh tabel setelah sukses
      } else {
        alert("Gagal: " + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat menyambungkan ke server.");
    }
  };

  return (
    <div className="flex h-screen bg-[#FAFAFA] overflow-hidden relative">
      {/* OVERLAY MOBILE */}
      {isMobileOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileOpen(false)} />}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out ${isMobileOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0"} ${isCollapsed ? "lg:w-20" : "lg:w-64"}`}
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
          <Link
            href="/admin/penghuni"
            className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-bold text-sm transition-colors group relative`}
          >
            <Users size={20} className="shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "hidden" : "block"}`}>Penghuni</span>
          </Link>
          <Link href="/admin/kamar" className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm transition-colors group relative`}>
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
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Penjaga Kost / Kamar</p>
              <h2 className="text-xl font-extrabold text-slate-900">Manajemen Kamar</h2>
            </div>
            <h2 className="md:hidden text-lg font-extrabold text-slate-900">Kamar</h2>
          </div>

          <div className="flex items-center gap-2 lg:gap-6">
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
          {/* TOOLBAR: SEARCH & FILTERS */}
          <div className="flex flex-col xl:flex-row justify-between items-center gap-4 mb-6">
            <div className="relative w-full xl:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Cari nomor kamar..." className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-blue-500" />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
              <button onClick={() => setIsModalOpen(true)} className="w-full xl:w-auto bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                <span className="text-lg leading-none">+</span> Tambah Kamar
              </button>
            </div>
          </div>

          {/* TABLE SECTION */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="border-b-2 border-slate-900 bg-white">
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase">No. Kamar</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase">Tipe</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase">Harga/Bulan</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase">Fasilitas</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-900 uppercase text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {isLoading ? (
                    <tr>
                      <td colSpan={6} className="text-center py-6 text-slate-500">
                        Memuat data kamar...
                      </td>
                    </tr>
                  ) : rooms.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-6 text-slate-500">
                        Belum ada kamar terdaftar.
                      </td>
                    </tr>
                  ) : (
                    rooms.map((room) => (
                      <tr key={room.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-bold text-slate-900">{room.nomor_kamar}</td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-600">{room.tipe}</td>
                        <td className="px-6 py-4 text-sm font-bold text-slate-700">Rp {room.harga.toLocaleString("id-ID")}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2.5 py-1 rounded text-[10px] md:text-xs font-bold uppercase tracking-wide
                            ${room.status === "TERSEDIA" ? "bg-emerald-100 text-emerald-700" : room.status === "DISEWA" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}
                          >
                            {room.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-600 truncate max-w-[200px]">{room.fasilitas || "-"}</td>
                        <td className="px-6 py-4 text-sm font-bold text-right flex justify-end gap-3">
                          <button onClick={() => handleEditClick(room)} className="text-slate-400 hover:text-blue-600 flex items-center gap-1 transition-colors">
                            <Edit2 size={16} /> Edit
                          </button>
                          <button onClick={() => handleDeleteClick(room.id, room.nomor_kamar)} className="text-slate-400 hover:text-red-600 flex items-center gap-1 transition-colors">
                            <Trash2 size={16} /> Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* ============================================================ */}
      {/* --- MODAL TAMBAH & EDIT KAMAR RESPONSIVE --- */}
      {/* ============================================================ */}
      <div className={`fixed inset-0 z-[100] transition-opacity duration-300 ease-out flex items-end md:items-center justify-center ${isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-black/60 z-0" onClick={handleCloseModal} />

        <div
          className={`
          relative z-10 bg-white transition-transform duration-300 ease-out w-full flex flex-col shadow-2xl
          fixed md:relative bottom-0 md:bottom-auto rounded-t-3xl md:rounded-none
          h-[90vh] md:h-auto 
          ${isModalOpen ? "translate-y-0" : "translate-y-full md:translate-y-0"}
          md:max-w-xl md:w-full md:m-auto md:rounded-2xl md:static md:max-h-[90vh]
        `}
        >
          <div className="h-20 flex items-center justify-between px-6 md:px-8 border-b border-slate-100 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600">
                <Building size={20} />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">{editingId ? "Edit Kamar" : "Tambah Kamar"}</h2>
            </div>
            <button onClick={handleCloseModal} className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  No. Kamar <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nomor_kamar"
                  value={formData.nomor_kamar}
                  onChange={handleInputChange}
                  placeholder="A-101"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Tipe <span className="text-red-500">*</span>
                </label>
                <select
                  name="tipe"
                  value={formData.tipe}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="Standard">Standard</option>
                  <option value="Deluxe">Deluxe</option>
                  <option value="VIP">VIP</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Harga/Bulan <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">Rp</span>
                  <input
                    type="number"
                    name="harga"
                    value={formData.harga}
                    onChange={handleInputChange}
                    placeholder="1200000"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Status Awal <span className="text-red-500">*</span>
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                >
                  <option value="TERSEDIA">Tersedia</option>
                  <option value="DISEWA">Disewa</option>
                  <option value="PERBAIKAN">Perbaikan</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Fasilitas</label>
              <textarea
                name="fasilitas"
                value={formData.fasilitas}
                onChange={handleInputChange}
                rows={3}
                placeholder="AC, Kasur, Lemari..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-medium text-slate-900 focus:outline-none focus:border-blue-500 transition-all"
              ></textarea>
            </div>
          </form>

          <div className="h-20 flex items-center justify-end gap-3 px-6 md:px-8 border-t border-slate-100 shrink-0 bg-white rounded-b-2xl">
            <button type="button" onClick={handleCloseModal} className="px-5 py-3 text-xs font-bold text-slate-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors">
              Batal
            </button>
            <button type="submit" onClick={handleSubmit} className="px-6 py-3 flex items-center gap-2 text-xs font-bold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-all active:scale-[0.98] shadow-sm">
              <Save size={16} />
              {editingId ? "Simpan Perubahan" : "Simpan Kamar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
