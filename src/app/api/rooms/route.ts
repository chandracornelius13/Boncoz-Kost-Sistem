import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// Inisialisasi Prisma Client
const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    // Menangkap data yang dikirim dari form frontend
    const body = await request.json();
    const { nomor_kamar, tipe, harga, status, fasilitas } = body;

    // Menyimpan data ke tabel Room di database MySQL
    const kamarBaru = await prisma.room.create({
      data: {
        nomor_kamar: nomor_kamar,
        tipe: tipe,
        harga: parseInt(harga), // Mengubah string harga menjadi angka (integer)
        status: status,
        fasilitas: fasilitas,
      },
    });

    // Mengembalikan respon sukses
    return NextResponse.json({ success: true, data: kamarBaru }, { status: 201 });
    
  } catch (error: any) {
    console.error("Gagal menambah kamar:", error);
    
    // Mengecek apakah error karena nomor kamar sudah ada (Unique constraint failed)
    if (error.code === 'P2002') {
      return NextResponse.json({ success: false, message: "Nomor kamar sudah terdaftar!" }, { status: 400 });
    }

    return NextResponse.json({ success: false, message: "Terjadi kesalahan pada server" }, { status: 500 });
  }
}

// FUNGSI GET: Untuk mengambil data kamar (Dipakai oleh Landing Page dan Tabel Admin)
export async function GET() {
  try {
    // Mengambil semua data kamar dari database menggunakan Prisma
    const rooms = await prisma.room.findMany({
      orderBy: {
        createdAt: 'desc' // Urutkan dari kamar yang paling baru ditambahkan
      }
    });

    // Mengembalikan data ke dalam bentuk JSON
    return NextResponse.json(rooms, { status: 200 });

  } catch (error) {
    console.error("Gagal mengambil data kamar:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan saat mengambil data kamar" }, 
      { status: 500 }
    );
  }
}

// FUNGSI PUT: Untuk mengedit / update data kamar
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, nomor_kamar, tipe, harga, status, fasilitas } = body;

    // Pastikan ID kamar dikirimkan
    if (!id) {
      return NextResponse.json({ success: false, message: "ID Kamar diperlukan" }, { status: 400 });
    }

    // Melakukan update ke database Prisma
    const kamarDiupdate = await prisma.room.update({
      where: { id: id },
      data: {
        nomor_kamar: nomor_kamar,
        tipe: tipe,
        harga: parseInt(harga), // Ubah string dari input form menjadi angka
        status: status,
        fasilitas: fasilitas,
      },
    });

    return NextResponse.json({ success: true, data: kamarDiupdate }, { status: 200 });
    
  } catch (error: any) {
    console.error("Gagal update kamar:", error);
    
    // Jika nomor kamar diubah tapi bentrok dengan nomor kamar lain
    if (error.code === 'P2002') {
      return NextResponse.json({ success: false, message: "Nomor kamar sudah terdaftar!" }, { status: 400 });
    }

    return NextResponse.json({ success: false, message: "Terjadi kesalahan pada server" }, { status: 500 });
  }
}

// FUNGSI DELETE: Untuk menghapus data kamar
export async function DELETE(request: Request) {
  try {
    // Mengambil parameter ID dari URL (contoh: /api/rooms?id=123)
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, message: "ID Kamar diperlukan" }, { status: 400 });
    }

    // Menghapus data kamar dari database Prisma
    await prisma.room.delete({
      where: { id: id },
    });

    return NextResponse.json({ success: true, message: "Kamar berhasil dihapus" }, { status: 200 });
    
  } catch (error) {
    console.error("Gagal menghapus kamar:", error);
    return NextResponse.json({ success: false, message: "Terjadi kesalahan saat menghapus data" }, { status: 500 });
  }
}