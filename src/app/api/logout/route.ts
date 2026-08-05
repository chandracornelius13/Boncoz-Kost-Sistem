import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ message: "Berhasil logout" }, { status: 200 });
  
  // Hapus identitas dengan mengosongkan token dan mengatur waktu kedaluwarsa jadi 0
  response.cookies.set({
    name: "token",
    value: "",
    path: "/",
    maxAge: 0,
  });
  
  return response;
}