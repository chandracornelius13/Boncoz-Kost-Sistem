import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode("kunci-rahasia-boncoz-2026");

export async function middleware(request: NextRequest) {
  // 1. Cek apakah user bawa "Kartu Identitas" (Token) di kantongnya (Cookie)
  const token = request.cookies.get('token')?.value;

  // 2. Kalau tidak bawa token, tendang kembali ke halaman Login (sesuaikan URL login-mu, misal "/")
  if (!token) {
    return NextResponse.redirect(new URL('/', request.url)); 
  }

  // 3. Kalau bawa token, kita cek keaslian tokennya
  try {
    await jwtVerify(token, JWT_SECRET);
    // Kalau asli, silakan masuk ke dashboard
    return NextResponse.next(); 
  } catch (error) {
    // Kalau tokennya palsu atau sudah kedaluwarsa, tendang lagi ke Login
    return NextResponse.redirect(new URL('/', request.url));
  }
}

// 4. Kasih tahu si Satpam, halaman mana saja yang harus dijaga ketat
export const config = {
  matcher: [
    '/penghuni/:path*', 
    '/admin/:path*', 
    '/owner/:path*'
  ], 
};