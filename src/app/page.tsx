"use client";

import React, { useState, useEffect } from "react";
import { Search, Wifi, Wind, Car, Video, ShieldCheck, CheckCircle, Smartphone, Lock, LayoutDashboard, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  // Definisi tipe data Kamar sesuai database
  interface Room {
    id: string;
    nomor_kamar: string;
    tipe: string;
    harga: number;
    status: string;
    foto_url: string | null;
  }

  // State untuk efek navbar saat di-scroll
  const [isScrolled, setIsScrolled] = useState(false);

  // State untuk menyimpan data kamar dari database
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    // Mengambil data kamar dari API
    const fetchRooms = async () => {
      try {
        const response = await fetch("/api/rooms");
        const data = await response.json();
        setRooms(data);
      } catch (error) {
        console.error("Gagal memuat data kamar:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRooms(); // Panggil fungsinya

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fungsi untuk smooth scroll presisi (tidak tertutup navbar)
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 80; // Tinggi navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const navLinks = [
    { name: "Beranda", id: "beranda" },
    { name: "Kamar", id: "kamar" },
    { name: "Fasilitas", id: "fasilitas" },
    { name: "Tentang", id: "tentang" },
    { name: "Kontak", id: "kontak" },
  ];

  // Fungsi untuk memformat angka ke Rupiah
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      minimumFractionDigits: 0,
    }).format(angka);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-800 selection:bg-blue-200">
      {/* 1. NAVBAR (Static White) */}
      <nav className="fixed top-0 w-full z-50 bg-white border-b border-slate-200 shadow-sm py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#beranda" onClick={(e) => scrollToSection(e, "beranda")} className="flex items-center gap-3 cursor-pointer group">
              <img src="/logo.png" alt="Logo BonCoz" className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-105" />
            </a>

            {/* Navigasi Desktop - Warna Teks Dibuat Gelap Permanen */}
            <div className="hidden md:flex space-x-10 text-md font-small text-slate-600">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`} onClick={(e) => scrollToSection(e, link.id)} className="transition-colors duration-300 cursor-pointer hover:text-blue-600">
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-5">
              <Link href="/login" className="font-medium text-sm transition-colors text-slate-600 hover:text-blue-600">
                Masuk
              </Link>
              <Link href="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-small text-sm transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 active:scale-95">
                Daftar
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section id="beranda" className="relative pt-40 pb-32 lg:pt-56 lg:pb-48 overflow-hidden flex items-center">
        {/* Gambar Background */}
        <div className="absolute inset-0 z-0">
          <img src="/hero-bg.png" alt="Background Kost" className="w-full h-full object-cover" />
          {/* Overlay Gradient (Kiri lebih gelap agar teks terbaca, kanan memudar) */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-slate-900/30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-blue-300 font-semibold text-xs mb-8 border border-white/20 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Sistem Manajemen Terpadu
            </div>

            <h1 className="text-5xl lg:text-[4.5rem] font-extrabold leading-[1.1] mb-6 text-white tracking-tight drop-shadow-lg">
              Kelola Kost Mudah, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Cari Kamar Cepat.</span>
            </h1>

            <p className="text-slate-200 text-md mb-10 leading-relaxed font-small drop-shadow-md max-w-xl">BonCoz membantu penghuni menemukan kamar terbaik dan memudahkan pemilik mengelola properti dalam satu ekosistem cerdas.</p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#kamar"
                onClick={(e) => scrollToSection(e, "kamar")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-medium flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_8px_30px_rgb(37,99,235,0.4)] hover:shadow-[0_8px_30px_rgb(37,99,235,0.6)] hover:-translate-y-1 backdrop-blur-md"
              >
                <Search size={18} /> Cari Kamar
              </a>
              <a
                href="#tentang"
                onClick={(e) => scrollToSection(e, "tentang")}
                className="bg-white/10 border border-white/20 text-white hover:bg-white/20 px-8 py-4 rounded-2xl font-small flex items-center justify-center transition-all duration-300 backdrop-blur-md"
              >
                Pelajari Sistem
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SEARCH SECTION (Floating & Minimalist) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 mb-24">
        <div className="bg-white/80 backdrop-blur-xl p-4 md:p-5 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row gap-3">
          <div className="flex-1 px-3 py-2 bg-slate-50/50 rounded-2xl border border-slate-100/50 hover:border-blue-200 transition-colors focus-within:bg-white focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Lokasi / Area</label>
            <input type="text" placeholder="Mau ngekost dimana?" className="w-full bg-transparent border-none p-0 focus:ring-0 text-sm font-small text-slate-800 placeholder-slate-400 outline-none" />
          </div>
          <div className="flex-1 px-3 py-2 bg-slate-50/50 rounded-2xl border border-slate-100/50 hover:border-blue-200 transition-colors">
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Tipe Kamar</label>
            <select className="w-full bg-transparent border-none p-0 focus:ring-0 text-sm font-semibold text-slate-800 outline-none cursor-pointer">
              <option>Semua Tipe</option>
              <option>Standard</option>
              <option>Deluxe</option>
              <option>VIP</option>
            </select>
          </div>
          <div className="flex-1 px-3 py-2 bg-slate-50/50 rounded-2xl border border-slate-100/50 hover:border-blue-200 transition-colors">
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Harga Maksimal</label>
            <select className="w-full bg-transparent border-none p-0 focus:ring-0 text-sm font-semibold text-slate-800 outline-none cursor-pointer">
              <option>Bebas</option>
              <option>Di bawah Rp 1.000.000</option>
              <option>Rp 1.000.000 - Rp 2.000.000</option>
              <option>Rp 2.000.000 - Rp 3.000.000</option>
            </select>
          </div>
          <div className="md:w-auto mt-2 md:mt-0">
            <button className="w-full h-full bg-slate-900 hover:bg-blue-600 text-white px-8 py-4 md:py-0 rounded-2xl font-bold transition-all duration-300 shadow-md active:scale-95 flex items-center justify-center gap-2">
              <Search size={18} /> <span className="md:hidden">Cari Kamar</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. FASILITAS UNGGULAN (Realistis) */}
      <section id="fasilitas" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4 tracking-tight text-slate-900">
              Fasilitas Standar <span className="text-blue-600">Terbaik</span>
            </h2>
            <p className="text-slate-500 text-md font-small tracking-wide">Kenyamanan dasar yang kami pastikan selalu tersedia dan berfungsi dengan baik untuk setiap penghuni.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { icon: <Wifi size={24} />, label: "WiFi Stabil" },
              { icon: <Wind size={24} />, label: "Kamar Ber-AC" },
              { icon: <Car size={24} />, label: "Parkir Motor/Mobil" },
              { icon: <Video size={24} />, label: "CCTV 24 Jam" },
              { icon: <ShieldCheck size={24} />, label: "Akses Keamanan" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group bg-[#FAFAFA] border border-slate-100 rounded-3xl p-6 flex flex-col items-center justify-center gap-4 transition-all duration-500 hover:bg-white hover:border-blue-100 hover:shadow-[0_8px_30px_rgb(37,99,235,0.08)] hover:-translate-y-1"
              >
                <div className="text-slate-400 group-hover:text-blue-600 bg-white group-hover:bg-blue-50/50 p-4 rounded-2xl transition-all duration-500 shadow-sm border border-slate-100 group-hover:border-blue-100">{item.icon}</div>
                <span className="font-bold text-sm text-slate-700 group-hover:text-slate-900">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PILIHAN KAMAR */}
      <section id="kamar" className="py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-4 tracking-normal text-slate-900">Kamar Tersedia</h2>
              <p className="text-slate-500 text-lg font-small">Pilih tipe kamar yang paling sesuai dengan kebutuhanmu.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 transition-colors group">
              Lihat Semua <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* kode lama (data dummy) */}
          {/* <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { nama: "Standard Room", tipe: "Standard", harga: "1.200.000", status: "Tersedia", bgBadge: "bg-slate-100 text-slate-600" },
              { nama: "Deluxe Plus", tipe: "Deluxe", harga: "1.800.000", status: "Tersedia", bgBadge: "bg-blue-50 text-blue-600" },
              { nama: "Premium Suite", tipe: "VIP", harga: "2.500.000", status: "Tersedia", bgBadge: "bg-indigo-50 text-indigo-600" },
              { nama: "Standard Balcony", tipe: "Standard", harga: "1.350.000", status: "2 Tersisa", bgBadge: "bg-slate-100 text-slate-600" },
            ].map((kamar, idx) => (
              <div key={idx} className="bg-white border border-slate-100/80 rounded-[2rem] overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 flex flex-col">
                <div className="h-56 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-10"></div>
                  <span className="text-slate-400 font-medium z-0 text-sm tracking-wide">[ Foto Ruangan ]</span>
                  <span className={`absolute top-4 right-4 z-20 text-[11px] font-bold px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20 shadow-sm ${kamar.bgBadge}`}>{kamar.tipe}</span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-extrabold text-xl mb-1 text-slate-900">{kamar.nama}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-2xl font-black text-blue-600">Rp {kamar.harga}</span>
                    <span className="text-xs font-semibold text-slate-400">/bln</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="text-[11px] font-bold bg-[#FAFAFA] border border-slate-100 text-slate-500 px-3 py-1 rounded-lg">K. Mandi Dalam</span>
                    <span className="text-[11px] font-bold bg-[#FAFAFA] border border-slate-100 text-slate-500 px-3 py-1 rounded-lg">AC</span>
                    <span className="text-[11px] font-bold bg-[#FAFAFA] border border-slate-100 text-slate-500 px-3 py-1 rounded-lg">Kasur</span>
                  </div>
                  <div className="mt-auto flex justify-between items-center pt-5 border-t border-slate-100">
                    <span className={`text-xs font-extrabold flex items-center gap-2 ${kamar.status === "Tersedia" ? "text-emerald-500" : "text-amber-500"}`}>
                      <span className={`relative flex h-2 w-2`}>
                        {kamar.status !== "Tersedia" && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>}
                        <span className={`relative inline-flex rounded-full h-2 w-2 ${kamar.status === "Tersedia" ? "bg-emerald-500" : "bg-amber-500"}`}></span>
                      </span>
                      {kamar.status}
                    </span>
                    <button className="bg-slate-50 text-slate-700 text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-900 hover:text-white transition-colors duration-300">Detail</button>
                  </div>
                </div>
              </div>
            ))}
          </div> */}

          {/* kode baru (sambung ke db) */}
          {isLoading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-slate-500 font-medium">Memuat data kamar...</p>
            </div>
          ) : rooms.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-3xl border border-slate-100">
              <p className="text-slate-500 font-medium">Belum ada data kamar. Silakan tambahkan melalui Prisma Studio.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {rooms.map((kamar) => (
                <div key={kamar.id} className="bg-white border border-slate-100/80 rounded-[2rem] overflow-hidden group hover:shadow-[0_20px_40px_rgb(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 flex flex-col">
                  <div className="h-56 bg-slate-100 relative overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                    {/* Jika foto_url ada, tampilkan gambar. Jika tidak, tampilkan teks standar */}
                    {kamar.foto_url ? (
                      <img src={kamar.foto_url} alt={`Kamar ${kamar.nomor_kamar}`} className="absolute inset-0 w-full h-full object-cover z-0" />
                    ) : (
                      <span className="text-slate-400 font-medium z-0 text-sm tracking-wide">[ Belum Ada Foto ]</span>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent z-10"></div>
                    <span className="absolute top-4 right-4 z-20 text-[11px] font-bold px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20 shadow-sm bg-white/90 text-slate-700">{kamar.tipe}</span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-extrabold text-xl mb-1 text-slate-900">Kamar {kamar.nomor_kamar}</h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-2xl font-black text-blue-600">Rp {formatRupiah(kamar.harga)}</span>
                      <span className="text-xs font-semibold text-slate-400">/bln</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-8">
                      <span className="text-[11px] font-bold bg-[#FAFAFA] border border-slate-100 text-slate-500 px-3 py-1 rounded-lg">K. Mandi Dalam</span>
                      <span className="text-[11px] font-bold bg-[#FAFAFA] border border-slate-100 text-slate-500 px-3 py-1 rounded-lg">AC</span>
                      <span className="text-[11px] font-bold bg-[#FAFAFA] border border-slate-100 text-slate-500 px-3 py-1 rounded-lg">Kasur</span>
                    </div>
                    <div className="mt-auto flex justify-between items-center pt-5 border-t border-slate-100">
                      <span className={`text-xs font-extrabold flex items-center gap-2 ${kamar.status === "TERSEDIA" ? "text-emerald-500" : "text-amber-500"}`}>
                        <span className={`relative flex h-2 w-2`}>
                          {kamar.status !== "TERSEDIA" && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>}
                          <span className={`relative inline-flex rounded-full h-2 w-2 ${kamar.status === "TERSEDIA" ? "bg-emerald-500" : "bg-amber-500"}`}></span>
                        </span>
                        {kamar.status}
                      </span>
                      <Link href={`/kamar/${kamar.id}`} className="bg-slate-50 text-slate-700 text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-900 hover:text-white transition-colors duration-300">
                        Detail
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. TENTANG SISTEM */}
      <section id="tentang" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight text-slate-900">Lebih dari Sekadar Kost</h2>
            <p className="text-slate-500 text-lg font-medium">Didukung sistem digital yang transparan untuk mempermudah hidupmu.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <LayoutDashboard size={22} />, title: "Satu Platform Terpadu", desc: "Pantau tagihan, komplain fasilitas, hingga perpanjangan sewa langsung dari dashboard pribadimu." },
              { icon: <CheckCircle size={22} />, title: "Pembayaran Otomatis", desc: "Bebas repot. Bayar via QRIS atau Virtual Account, tagihan langsung terkonfirmasi otomatis." },
              { icon: <Smartphone size={22} />, title: "Notifikasi Cerdas", desc: "Tak ada lagi denda telat bayar. Sistem akan mengirim pengingat halus via WhatsApp sebelum jatuh tempo." },
            ].map((fitur, idx) => (
              <div key={idx} className="group p-8 rounded-[2rem] bg-[#FAFAFA] border border-slate-100 hover:bg-slate-900 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-1">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-700 mb-6 shadow-sm border border-slate-100 group-hover:bg-slate-800 group-hover:text-blue-400 group-hover:border-slate-700 transition-all duration-500">
                  {fitur.icon}
                </div>
                <h3 className="font-extrabold text-lg text-slate-900 mb-3 group-hover:text-white transition-colors">{fitur.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-400 transition-colors">{fitur.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>

          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 relative z-10 tracking-tight">Siap Pindah ke Kos Baru?</h2>
          <p className="text-slate-300 mb-10 text-lg max-w-xl mx-auto relative z-10 font-medium">Buat akun sekarang untuk mulai mencari kamar dan nikmati kemudahan manajemen BonCoz.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Link href="/register" className="bg-blue-600 text-white hover:bg-blue-500 px-8 py-4 rounded-2xl font-bold transition-all duration-300 shadow-[0_8px_30px_rgb(37,99,235,0.3)] hover:-translate-y-1 active:scale-95">
              Buat Akun Sekarang
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer id="kontak" className="bg-slate-900 border-t border-slate-100 py-12 px-4 sm:px-6 lg:px-8 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <a href="#beranda" onClick={(e) => scrollToSection(e, "beranda")} className="flex items-center gap-2 cursor-pointer group">
            <img src="/Logo Dark.png" alt="Logo BonCoz Footer" className="w-10 h-10 rounded-xl object-contain transition-transform duration-300 group-hover:scale-105" />
            <span className="font-extrabold text-xl text-slate-900">BonCoz</span>
          </a>
          <p className="text-slate-400 font-medium">© 2026 BonCoz – Sistem Manajemen Kost</p>
          <div className="flex gap-8 font-bold text-slate-500">
            <a href="#" className="hover:text-slate-900 transition-colors">
              Privasi
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">
              Ketentuan
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">
              Bantuan
            </a>
          </div>
        </div>
      </footer>

      {/* Animasi kustom untuk floating Hero Image (Tambahkan ke globals.css jika ingin rapi, atau Tailwind akan memprosesnya otomatis di Next 16) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes wiggle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
      `,
        }}
      />
    </div>
  );
}
