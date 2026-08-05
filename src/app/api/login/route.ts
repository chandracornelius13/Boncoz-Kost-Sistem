import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt"; // (atau bcryptjs)
import { SignJWT } from "jose"; // <-- BAGIAN 1: Tambahkan ini di atas

const prisma = new PrismaClient();

// Secret Key untuk Token (Bisa kamu ganti teksnya bebas)
const JWT_SECRET = new TextEncoder().encode("kunci-rahasia-boncoz-2026");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    const user = await prisma.user.findUnique({
      where: { email: email },
    });

    if (!user) {
      return NextResponse.json({ message: "Email tidak terdaftar, silakan daftar dulu." }, { status: 404 });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return NextResponse.json({ message: "Password yang kamu masukkan salah." }, { status: 401 });
    }

    let redirectUrl = "/dashboard";
    if (user.role === "PENGHUNI") redirectUrl = "/penghuni/dashboard";
    if (user.role === "PENJAGA") redirectUrl = "/admin/dashboard";
    if (user.role === "PEMILIK") redirectUrl = "/owner/dashboard";

    // --- BAGIAN 2: Membuat Token Identitas ---
    const token = await new SignJWT({ 
      id: user.id, 
      role: user.role, 
      email: user.email 
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("1d") // Token aktif selama 1 hari
      .sign(JWT_SECRET);

    // --- BAGIAN 3: Mengirim balasan sekalian menyisipkan Cookie ---
    const response = NextResponse.json(
      { message: "Login berhasil!", redirectUrl: redirectUrl },
      { status: 200 }
    );

    // Menyimpan token ke Cookie browser agar aman
    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true, // Biar tidak bisa di-hack lewat Javascript (XSS)
      path: "/",
      maxAge: 60 * 60 * 24, // 1 hari
    });

    return response;

  } catch (error) {
    console.error("Error saat login:", error);
    return NextResponse.json({ message: "Terjadi kesalahan pada server." }, { status: 500 });
  }
}