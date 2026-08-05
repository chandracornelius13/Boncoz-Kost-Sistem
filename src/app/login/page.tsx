"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Untuk pindah halaman setelah login

export default function LoginPage() {
  const router = useRouter();
  
  // 1. State untuk menangkap inputan user
  const [role, setRole] = useState("Penghuni");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // State untuk status loading & error
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const roles = ["Penghuni", "Penjaga Kost", "Pemilik"];

  // 2. Fungsi Aksi saat tombol "Masuk" ditekan
  // const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault(); // Mencegah halaman ke-refresh
  //   setErrorMsg("");
  //   setIsLoading(true);

  //   try {
  //     // NANTI DI SINI KITA AKAN PANGGIL API UNTUK CEK DATABASE
  //     console.log("Mencoba login dengan:", { email, password, role });
      
  //     // Simulasi loading sementara (bisa dihapus nanti)
  //     await new Promise((resolve) => setTimeout(resolve, 1000));
      
  //     // Contoh jika login berhasil:
  //     alert(`Berhasil! Nanti akan dialihkan ke dashboard ${role}`);
  //     // router.push("/dashboard"); 

  //   } catch (error) {
  //     setErrorMsg("Terjadi kesalahan saat login. Coba lagi.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  // 2. Fungsi Aksi saat tombol "Masuk" ditekan
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); 
    setErrorMsg("");
    setIsLoading(true);

    try {
      // Mengirim email dan password ke API route yang baru kita buat
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      // Menangkap balasan dari API
      const data = await response.json();

      if (response.ok) {
        // Jika sukses (status 200), langsung pindah halaman pakai router dari Next.js
        router.push(data.redirectUrl);
      } else {
        // Jika gagal (email salah/password salah), tampilkan pesan error dari API
        setErrorMsg(data.message);
      }
    } catch (error) {
      setErrorMsg("Koneksi terputus. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-900 md:bg-[#FAFAFA] font-sans selection:bg-blue-200">
      {/* SISI KIRI - Sama seperti sebelumnya */}
      <div 
        className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 min-h-[45vh] md:min-h-screen text-white relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/bg-login.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-900/70 z-0"></div>
        <div className="relative z-10 flex flex-col items-center">
          <img src="/Logo Dark.png" alt="Logo BonCoz" className="w-20 h-20 object-contain mb-4 rounded-2xl drop-shadow-[0_8px_30px_rgb(37,99,235,0.4)]" />
          <h1 className="text-3xl font-extrabold mb-3 tracking-tight">BonCoz</h1>
          <p className="text-sm text-slate-300 text-center max-w-xs leading-relaxed font-medium">Sistem Manajemen Kost Terpadu untuk penghuni, penjaga, dan pemilik kost.</p>
        </div>
      </div>

      {/* SISI KANAN - Form Login */}
      <div className="w-full md:w-1/2 bg-white rounded-t-[2rem] md:rounded-none -mt-6 md:mt-0 relative flex flex-col justify-center px-6 py-12 md:px-16 lg:px-24 flex-grow shadow-[0_-10px_40px_rgba(0,0,0,0.1)] md:shadow-none z-10">
        <div className="max-w-md w-full mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-1 tracking-tight">Masuk ke Akun</h2>
          <p className="text-slate-500 text-sm mb-8 font-medium">Silakan masuk untuk melanjutkan</p>

          {/* Menampilkan pesan error jika ada */}
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-100 text-red-600 text-xs font-bold rounded-lg border border-red-200">
              {errorMsg}
            </div>
          )}

          {/* 3. Tambahkan onSubmit pada form */}
          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Role Selector */}
            <div className="flex p-1 bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
              {roles.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-3 text-xs font-bold rounded-lg transition-all duration-300 ${role === r ? "bg-slate-900 text-white shadow-sm" : "bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100"}`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Input Email */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Alamat Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} // Mengubah state saat diketik
                required
                placeholder="nama@email.com"
                className="w-full bg-slate-50/50 border border-slate-200 rounded-xl p-4 text-sm font-semibold text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 placeholder:font-medium"
              />
            </div>

            {/* Input Password */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} // Mengubah state saat diketik
                required
                placeholder="Min. 8 karakter"
                className="w-full bg-slate-50/50 border border-slate-200 rounded-xl p-4 text-sm font-semibold text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 placeholder:font-medium"
              />
            </div>

            {/* Tombol Submit (Ubah type jadi submit) */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full text-white font-bold py-4 rounded-xl transition-all duration-300 mt-4 
                ${isLoading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-[0_8px_30px_rgb(37,99,235,0.3)] hover:shadow-[0_8px_30px_rgb(37,99,235,0.5)] active:scale-[0.98]"}`}
            >
              {isLoading ? "Memeriksa..." : "Masuk"}
            </button>

            {/* Links */}
            <div className="flex justify-between items-center text-xs font-bold pt-4">
              <Link href="/forgot-password" className="text-slate-500 hover:text-blue-600 transition-colors">
                Lupa Password?
              </Link>
              <Link href="/register" className="text-slate-900 hover:text-blue-600 transition-colors">
                Daftar Akun Baru
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}