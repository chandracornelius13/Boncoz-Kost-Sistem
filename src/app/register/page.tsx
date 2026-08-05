"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { ArrowRight, ArrowLeft, Home, Key, Building, Upload, Search, Wifi, AirVent, Bath, Check } from "lucide-react";

// Data Dummy Kamar untuk Langkah 4 (penghuni)
// const dummyRooms = [
//   { id: "1", no: "A-101", type: "Standard", price: 1200000, status: "Tersedia", facilities: ["WiFi", "AC", "KM Dalam"] },
//   { id: "2", no: "B-201", type: "Deluxe", price: 1800000, status: "Tersedia", facilities: ["WiFi", "AC", "KM Dalam", "Balkon"] },
//   { id: "3", no: "A-103", type: "Standard", price: 1200000, status: "Tersedia", facilities: ["WiFi", "AC"] },
//   { id: "4", no: "C-301", type: "VIP", price: 2500000, status: "Tidak Tersedia", facilities: ["WiFi", "AC", "KM Dalam", "Dapur"] },
// ];

// Data Dummy Area untuk Langkah 4 (Penjaga Kost)
const dummyAreas = [
  { id: "area-1", nama: "Gedung A - Lantai 1 & 2", desc: "20 kamar (Standard)", status: "Butuh Penjaga" },
  { id: "area-2", nama: "Gedung B - Lantai 2 & 3", desc: "18 kamar (Deluxe)", status: "Butuh Penjaga" },
  { id: "area-3", nama: "Gedung C - Lantai 3", desc: "12 kamar (VIP)", status: "Sudah Ada Penjaga" },
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);

  // State untuk menyimpan seluruh data form
  const [formData, setFormData] = useState({
    role: "", // 'penghuni', 'penjaga', 'pemilik'
    nama: "",
    email: "",
    nohp: "",
    password: "",
    confirmPassword: "", // Step 2
    jenisKelamin: "",
    tanggalLahir: "",
    pekerjaan: "",
    asalKota: "",
    alamat: "",
    kontakDaruratNama: "",
    kontakDaruratHp: "", // Step 3
    selectedRoom: "", // Step 4 (untuk penghuni)
    namaProperti: "",
    jumlahKamarProperti: "",
    npwp: "",
    alamatProperti: "",
    tipeKamarTersedia: "",
    hargaSewaMulai: "",
    nomorRekening: "",
    namaPemilikRekening: "",
    pengalamanKerja: "",
    kodeReferral: "",
    selectedArea: "",
    jadwalKerja: "",
    catatanPemilik: "",
  });

  // --- STATE UNTUK DATA KAMAR DARI DATABASE ---
  const [rooms, setRooms] = useState<any[]>([]);
  const [isLoadingRooms, setIsLoadingRooms] = useState(true);

  // --- TAMBAHAN BARU ---
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mengambil data kamar saat halaman pertama kali dimuat
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await fetch("/api/rooms");
        const data = await response.json();
        if (response.ok) {
          setRooms(data);
        }
      } catch (error) {
        console.error("Gagal mengambil data kamar:", error);
      } finally {
        setIsLoadingRooms(false);
      }
    };
    fetchRooms();
  }, []);

  const handleRegister = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        alert("Pendaftaran Berhasil! Silakan login dengan akun Anda.");
        router.push('/login'); // Akan melempar user ke halaman login
      } else {
        alert("Gagal: " + result.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Terjadi kesalahan koneksi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (step === 1 && !formData.role) {
      alert("Silakan pilih salah satu peran terlebih dahulu.");
      return;
    }
    setStep((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // UI KOMPONEN: Header Tiap Langkah (Dengan Badge Role)
  const StepHeader = ({ title, showRoleBadge = true }: { title: string; showRoleBadge?: boolean }) => (
    <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
      <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">{title}</h3>
      {showRoleBadge && formData.role && (
        <span className="bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-wider">{formData.role === "penghuni" ? "Penghuni" : formData.role === "pemilik" ? "Pemilik" : "Penjaga"}</span>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-blue-200">
      {/* HEADER LOGO & JUDUL */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8">
        <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-4 shadow-lg">B</div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Daftar Akun BonCoz</h2>
        <p className="text-sm text-slate-500 font-medium mt-2">Lengkapi 4 langkah pendaftaran berikut</p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-3xl">
        <div className="bg-white py-8 px-4 sm:px-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] border border-slate-200">
          {/* ================= PROGRESS INDICATOR (STEPPER) ================= */}
          <div className="mb-10 relative">
            <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-slate-100 rounded-full z-0"></div>
            {/* Indikator Garis Aktif */}
            <div className="absolute left-8 top-1/2 -translate-y-1/2 h-1 bg-slate-900 rounded-full z-0 transition-all duration-500" style={{ width: `${((step - 1) / 3) * 100}%` }}></div>

            <div className="flex justify-between relative z-10">
              {["Pilih Role", "Data Pribadi", "Dokumen & Info", "Finalisasi"].map((label, index) => {
                const stepNumber = index + 1;
                const isActive = step === stepNumber;
                const isCompleted = step > stepNumber;

                return (
                  <div key={label} className="flex flex-col items-center gap-2 bg-white px-2 w-24">
                    <div
                      className={`w-10 h-10 rounded-xl font-bold flex items-center justify-center transition-colors duration-300 ${
                        isActive ? "bg-slate-900 text-white shadow-md" : isCompleted ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-400 border border-slate-200"
                      }`}
                    >
                      {isCompleted ? <Check size={18} /> : stepNumber}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider text-center ${isActive || isCompleted ? "text-slate-900" : "text-slate-400"}`}>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ================= KONTEN LANGKAH 1: PILIH ROLE ================= */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <StepHeader title="Langkah 1: Pilih Peran Anda" showRoleBadge={false} />
              <p className="text-sm font-medium text-slate-500 mb-6 leading-relaxed">Pilih peran yang sesuai. Peran menentukan fitur dan akses yang Anda dapatkan setelah login.</p>

              <div className="space-y-4">
                {/* OPSI PENGHUNI */}
                <label className={`block border-2 rounded-2xl p-5 cursor-pointer transition-all duration-200 ${formData.role === "penghuni" ? "border-slate-900 bg-slate-50" : "border-slate-200 hover:border-slate-300"}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <Home size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-extrabold text-slate-900">Penghuni</h4>
                        <input type="radio" name="role" value="penghuni" checked={formData.role === "penghuni"} onChange={handleInputChange} className="w-5 h-5 accent-slate-900" />
                      </div>
                      <p className="text-sm font-medium text-slate-500 mb-3">Saya ingin menyewa kamar kost dan mengelola pembayaran sewa.</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">Cari & pesan kamar</span>
                        <span className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">Bayar sewa digital</span>
                        <span className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">Lihat tagihan & riwayat</span>
                      </div>
                    </div>
                  </div>
                </label>

                {/* OPSI PENJAGA KOST (Disabled sementara sesuai instruksi) */}
                <label className={`block border-2 rounded-2xl p-5 cursor-pointer transition-all duration-200 ${formData.role === "penjaga" ? "border-slate-900 bg-slate-50" : "border-slate-200 hover:border-slate-300"}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                      <Key size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-extrabold text-slate-900">Penjaga Kost</h4>
                        <input type="radio" name="role" value="penjaga" checked={formData.role === "penjaga"} onChange={handleInputChange} className="w-5 h-5 accent-slate-900" />
                      </div>
                      <p className="text-sm font-medium text-slate-500 mb-3">Saya mengelola operasional harian kost atas nama pemilik.</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">Kelola data penghuni</span>
                        <span className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">Verifikasi pembayaran</span>
                      </div>
                    </div>
                  </div>
                </label>

                {/* OPSI PEMILIK (Disabled sementara sesuai instruksi) */}
                <label className={`block border-2 rounded-2xl p-5 cursor-pointer transition-all duration-200 ${formData.role === "pemilik" ? "border-slate-900 bg-slate-50" : "border-slate-200 hover:border-slate-300"}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                      <Building size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-extrabold text-slate-900">Pemilik</h4>
                        <input type="radio" name="role" value="pemilik" checked={formData.role === "pemilik"} onChange={handleInputChange} className="w-5 h-5 accent-slate-900" />
                      </div>
                      <p className="text-sm font-medium text-slate-500 mb-3">Saya pemilik properti kost dan ingin memantau pendapatan.</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">Rekap pendapatan</span>
                        <span className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">Laporan keuangan</span>
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* ================= KONTEN LANGKAH 2: DATA PRIBADI ================= */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <StepHeader title="Langkah 2: Data Pribadi" />

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleInputChange}
                    placeholder="Masukkan nama lengkap sesuai KTP"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Alamat Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="nama@email.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nomor HP / WhatsApp</label>
                  <input
                    type="tel"
                    name="nohp"
                    value={formData.nohp}
                    onChange={handleInputChange}
                    placeholder="+62 8xx xxxx xxxx"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Min. 8 karakter, kombinasi huruf & angka"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Konfirmasi Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Ulangi password Anda"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                  <p className="text-[11px] font-medium text-slate-500 mt-2 bg-slate-50 p-3 rounded-lg border border-slate-100">* Password harus mengandung min. 8 karakter, 1 huruf kapital, dan 1 angka.</p>
                </div>
              </div>
            </div>
          )}

          {/* ================= KONTEN LANGKAH 3: DOKUMEN & INFO ================= */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <StepHeader title="Langkah 3: Dokumen & Informasi Tambahan" />

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Jenis Kelamin</label>
                    <select
                      name="jenisKelamin"
                      value={formData.jenisKelamin}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                    >
                      <option value="">Pilih jenis kelamin</option>
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Tanggal Lahir</label>
                    <input
                      type="date"
                      name="tanggalLahir"
                      value={formData.tanggalLahir}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Pekerjaan / Status</label>
                    <select
                      name="pekerjaan"
                      value={formData.pekerjaan}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                    >
                      <option value="">Mahasiswa / Karyawan / Lainnya</option>
                      <option value="Mahasiswa">Mahasiswa</option>
                      <option value="Karyawan">Karyawan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Asal Kota</label>
                    <input
                      type="text"
                      name="asalKota"
                      value={formData.asalKota}
                      onChange={handleInputChange}
                      placeholder="Kota asal Anda"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Alamat Asal Lengkap</label>
                  <input
                    type="text"
                    name="alamat"
                    value={formData.alamat}
                    onChange={handleInputChange}
                    placeholder="Jl. nama jalan No. xx, Kecamatan, Kota, Provinsi"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Kontak Darurat</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input
                      type="text"
                      name="kontakDaruratNama"
                      value={formData.kontakDaruratNama}
                      onChange={handleInputChange}
                      placeholder="Nama lengkap (hubungan)"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                    />
                    <input
                      type="tel"
                      name="kontakDaruratHp"
                      value={formData.kontakDaruratHp}
                      onChange={handleInputChange}
                      placeholder="+62 8xx xxxx xxxx"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                    />
                  </div>
                </div>
                {/* --- TAMBAHKAN KODE INI DI BAWAH KONTAK DARURAT (STEP 3) --- */}
                {formData.role === "pemilik" && (
                  <div className="pt-6 border-t border-slate-200 space-y-5">
                    <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-4">INFO TAMBAHAN - PEMILIK KOST</h4>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nama Properti / Kost</label>
                      <input
                        type="text"
                        name="namaProperti"
                        value={formData.namaProperti}
                        onChange={handleInputChange}
                        placeholder="Contoh: Kost Pak Budi Selatan"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Jumlah Kamar Dimiliki</label>
                      <input
                        type="number"
                        name="jumlahKamarProperti"
                        value={formData.jumlahKamarProperti}
                        onChange={handleInputChange}
                        placeholder="Contoh: 20"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">NPWP (Opsional)</label>
                      <input
                        type="text"
                        name="npwp"
                        value={formData.npwp}
                        onChange={handleInputChange}
                        placeholder="xx.xxx.xxx.x-xxx.xxx"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                  </div>
                )}

                {/* --- TAMBAHKAN KODE INI DI BAWAH INFO TAMBAHAN PEMILIK (STEP 3) --- */}
                {formData.role === "penjaga" && (
                  <div className="pt-6 border-t border-slate-200 space-y-5">
                    <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-4">INFO TAMBAHAN - PENJAGA KOST</h4>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Pengalaman Kerja</label>
                      <select
                        name="pengalamanKerja"
                        value={formData.pengalamanKerja}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      >
                        <option value="">Belum ada / 1-2 th / 3+ th</option>
                        <option value="Belum ada">Belum ada pengalaman</option>
                        <option value="1-2 tahun">1 - 2 tahun</option>
                        <option value="Lebih dari 3 tahun">Lebih dari 3 tahun</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Kode Referral / Nama Pemilik Kost</label>
                      <input
                        type="text"
                        name="kodeReferral"
                        value={formData.kodeReferral}
                        onChange={handleInputChange}
                        placeholder="Opsional - jika sudah dikenal pemilik"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= KONTEN LANGKAH 4: PILIH KAMAR ================= */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              {/* --- TAMPILAN JIKA ROLE PENGHUNI --- */}
              {formData.role === "penghuni" && (
                <>
                  <StepHeader title="Langkah 4: Pilih Kamar" />

                  {/* Kolom Pencarian */}
                  <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="text"
                      placeholder="Cari nomor atau tipe kamar..."
                      className="w-full bg-white border-2 border-slate-200 rounded-xl pl-12 pr-4 py-3.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                    />
                  </div>

                  {/* Grid Kamar */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {isLoadingRooms ? (
                      <div className="col-span-1 sm:col-span-2 text-center py-10 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl">
                        <p className="text-sm font-bold text-slate-500 animate-pulse">Memuat daftar kamar dari database...</p>
                      </div>
                    ) : rooms.length === 0 ? (
                      <div className="col-span-1 sm:col-span-2 text-center py-10 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl">
                        <p className="text-sm font-bold text-slate-500">Belum ada kamar yang terdaftar.</p>
                      </div>
                    ) : (
                      rooms.map((room) => {
                        const isTersedia = room.status === "TERSEDIA";
                        // Memecah teks fasilitas dari database (contoh: "AC, WiFi") menjadi array
                        const fasilitasArray = room.fasilitas ? room.fasilitas.split(",").map((f: string) => f.trim()) : [];

                        return (
                          <div
                            key={room.id}
                            onClick={() => isTersedia && setFormData({ ...formData, selectedRoom: room.id })}
                            className={`border-2 rounded-2xl p-5 transition-all duration-200 ${
                              !isTersedia
                                ? "bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed"
                                : formData.selectedRoom === room.id
                                  ? "border-slate-900 bg-slate-50 shadow-md ring-4 ring-slate-900/10"
                                  : "border-slate-200 hover:border-slate-300 cursor-pointer bg-white"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="text-base font-black text-slate-900 mb-1">Kamar {room.nomor_kamar}</h4>
                                <div className="text-sm font-extrabold text-slate-900">
                                  Rp {room.harga.toLocaleString("id-ID")} <span className="text-xs font-semibold text-slate-400 font-sans">/bulan</span>
                                </div>
                              </div>
                              <span className="text-[10px] font-bold border border-slate-200 px-2 py-1 rounded bg-white text-slate-600 uppercase tracking-wider">{room.tipe}</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {fasilitasArray.map((fac: string, idx: number) => (
                                <span key={idx} className="text-[10px] font-bold bg-white border border-slate-200 px-2 py-1 rounded flex items-center gap-1 text-slate-600">
                                  {/* Menyesuaikan icon jika ada kata kunci tertentu */}
                                  {fac.toLowerCase().includes("wifi") && <Wifi size={12} />}
                                  {fac.toLowerCase().includes("ac") && <AirVent size={12} />}
                                  {fac.toLowerCase().includes("km dalam") && <Bath size={12} />}
                                  {fac}
                                </span>
                              ))}
                            </div>

                            <div>
                              <span className={`text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-wider ${isTersedia ? "bg-slate-900 text-white" : "bg-slate-200 text-slate-500"}`}>{room.status}</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Box Kamar Dipilih */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Kamar Dipilih:</p>
                      {formData.selectedRoom ? (
                        <p className="text-sm font-extrabold text-slate-900">
                          Kamar {rooms.find((r) => r.id === formData.selectedRoom)?.nomor_kamar} - {rooms.find((r) => r.id === formData.selectedRoom)?.tipe}
                        </p>
                      ) : (
                        <p className="text-sm font-bold text-slate-400 italic">Belum ada kamar yang dipilih</p>
                      )}
                    </div>
                    {formData.selectedRoom && (
                      <div className="w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center">
                        <Check size={20} />
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* --- TAMBAHKAN TAMPILAN JIKA ROLE PEMILIK DI SINI --- */}
              {formData.role === "pemilik" && (
                <>
                  <StepHeader title="Langkah 4: Data Properti Kost" />
                  <p className="text-sm font-medium text-slate-500 mb-6 leading-relaxed">Lengkapi informasi properti kost Anda untuk memulai pengelolaan di BonCoz.</p>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nama Kost / Properti</label>
                      <input
                        type="text"
                        name="namaProperti"
                        value={formData.namaProperti}
                        onChange={handleInputChange}
                        placeholder="Contoh: Kost Eksklusif Merdeka"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Alamat Properti Lengkap</label>
                      <input
                        type="text"
                        name="alamatProperti"
                        value={formData.alamatProperti}
                        onChange={handleInputChange}
                        placeholder="Jl. nama jalan No. xx, Kecamatan, Kota"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Jumlah Total Kamar</label>
                      <input
                        type="number"
                        name="jumlahKamarProperti"
                        value={formData.jumlahKamarProperti}
                        onChange={handleInputChange}
                        placeholder="Contoh: 50"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Tipe Kamar Tersedia</label>
                        <input
                          type="text"
                          name="tipeKamarTersedia"
                          value={formData.tipeKamarTersedia}
                          onChange={handleInputChange}
                          placeholder="Standard / Deluxe / VIP / Campuran"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Harga Sewa Mulai Dari</label>
                        <input
                          type="text"
                          name="hargaSewaMulai"
                          value={formData.hargaSewaMulai}
                          onChange={handleInputChange}
                          placeholder="Rp xxx.xxx / bulan"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nomor Rekening Bank</label>
                        <input
                          type="text"
                          name="nomorRekening"
                          value={formData.nomorRekening}
                          onChange={handleInputChange}
                          placeholder="Nama Bank - No. Rekening"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nama Pemilik Rekening</label>
                        <input
                          type="text"
                          name="namaPemilikRekening"
                          value={formData.namaPemilikRekening}
                          onChange={handleInputChange}
                          placeholder="Sesuai buku tabungan"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Foto Depan Properti</label>
                      <div className="border-2 border-dashed border-slate-300 bg-slate-50 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-100 hover:border-slate-400 transition-colors">
                        <span className="text-sm font-bold text-slate-600">[ Upload foto tampak depan kost ]</span>
                      </div>
                      <p className="text-[11px] font-bold text-slate-400 mt-2">Format: JPG, PNG. Maks 5MB.</p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-6">
                      <p className="text-xs font-semibold text-slate-600 leading-relaxed">Tim BonCoz akan melakukan verifikasi properti dalam 2x24 jam kerja sebelum akun Pemilik diaktifkan.</p>
                    </div>
                  </div>
                </>
              )}

              {/* --- TAMBAHKAN TAMPILAN JIKA ROLE PENJAGA KOST DI SINI --- */}
              {formData.role === "penjaga" && (
                <>
                  <StepHeader title="Langkah 4: Konfirmasi & Area Tugas" />
                  <p className="text-sm font-medium text-slate-500 mb-6 leading-relaxed">Pilih lokasi / area kost yang akan Anda kelola. Admin pemilik akan memverifikasi penugasan Anda.</p>

                  {/* List Area */}
                  <div className="space-y-4 mb-8">
                    {dummyAreas.map((area) => (
                      <div
                        key={area.id}
                        onClick={() => area.status === "Butuh Penjaga" && setFormData({ ...formData, selectedArea: area.id })}
                        className={`border-2 rounded-2xl p-5 transition-all duration-200 flex justify-between items-center ${
                          area.status !== "Butuh Penjaga"
                            ? "bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed"
                            : formData.selectedArea === area.id
                              ? "border-slate-900 bg-slate-50 shadow-md ring-4 ring-slate-900/10"
                              : "border-slate-200 hover:border-slate-300 cursor-pointer bg-white"
                        }`}
                      >
                        <div>
                          <h4 className="text-base font-black text-slate-900 mb-1">{area.nama}</h4>
                          <p className="text-sm font-medium text-slate-500">{area.desc}</p>
                        </div>
                        <span className={`text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-wider ${area.status === "Butuh Penjaga" ? "bg-slate-900 text-white" : "bg-slate-200 text-slate-400 border border-slate-200"}`}>
                          {area.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Jadwal Kerja yang Diinginkan</label>
                      <select
                        name="jadwalKerja"
                        value={formData.jadwalKerja}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      >
                        <option value="">Pilih jadwal: Pagi / Sore / Full-Day</option>
                        <option value="Pagi">Pagi (06:00 - 14:00)</option>
                        <option value="Sore">Sore (14:00 - 22:00)</option>
                        <option value="Full-Day">Full-Day (Tinggal di kost)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Catatan untuk Pemilik (Opsional)</label>
                      <input
                        type="text"
                        name="catatanPemilik"
                        value={formData.catatanPemilik}
                        onChange={handleInputChange}
                        placeholder="Tuliskan motivasi atau pengalaman relevan Anda..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-900 transition-colors"
                      />
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-6">
                      <p className="text-xs font-semibold text-slate-600 leading-relaxed">Pendaftaran sebagai Penjaga Kost memerlukan persetujuan dari Pemilik. Anda akan dihubungi dalam 1x24 jam kerja.</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ================= BUTTONS NAVIGATION ================= */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex gap-4">
            {step > 1 && (
              <button
                onClick={handlePrev}
                className="w-1/3 flex items-center justify-center gap-2 bg-white border-2 border-slate-200 text-slate-700 font-bold py-4 rounded-xl hover:bg-slate-50 transition-colors duration-300 active:scale-[0.98]"
              >
                <ArrowLeft size={18} /> Kembali
              </button>
            )}

            {step < 4 ? (
              <button
                onClick={handleNext}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98]"
              >
                Lanjut <ArrowRight size={18} />
              </button>
            ) : (
              <button
              onClick={handleRegister}
                // onClick={() => alert("Pendaftaran Berhasil! Lanjut ke integrasi database nanti ya.")}
                disabled={(formData.role === "penghuni" && !formData.selectedRoom) || (formData.role === "penjaga" && !formData.selectedArea)}
                className={`flex-1 flex items-center justify-center gap-2 font-bold py-4 rounded-xl transition-all duration-300 ${
                  (formData.role === "penghuni" && !formData.selectedRoom) || (formData.role === "penjaga" && !formData.selectedArea)
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                    : "bg-slate-900 text-white shadow-md hover:shadow-lg hover:bg-slate-800 active:scale-[0.98]"
                }`}
              >
                {isSubmitting ? 'Memproses...' : 'Daftar Sekarang'}
              </button>
            )}
          </div>
        </div>

        {/* LINK LOGIN */}
        <p className="mt-8 text-center text-sm font-medium text-slate-500 pb-12">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-bold text-slate-900 hover:text-blue-600 underline underline-offset-4 transition-colors">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
