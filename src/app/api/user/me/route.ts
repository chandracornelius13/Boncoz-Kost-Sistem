import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const JWT_SECRET = new TextEncoder().encode("kunci-rahasia-boncoz-2026");

export async function GET() {
  try {
    // 1. PERBAIKAN: Tambahkan 'await' sebelum cookies()
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    
    if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const verified = await jwtVerify(token, JWT_SECRET);
    const userId = verified.payload.id as string; 

    const user = await prisma.user.findUnique({
      where: { id: userId }, 
    });

    if (!user) return NextResponse.json({ message: "User tidak ditemukan" }, { status: 404 });

    return NextResponse.json({ 
      // 2. PERBAIKAN: Ubah user.name menjadi user.nama
      name: user.nama || user.email 
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: "Error" }, { status: 500 });
  }
}