import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Cek apakah email sudah pernah didaftarkan
    const existingUser = await prisma.user.findUnique({
      where: { email: body.email }
    });

    if (existingUser) {
      return NextResponse.json({ success: false, message: "Email sudah terdaftar!" }, { status: 400 });
    }

    // 2. Enkripsi (Hash) Password
    const hashedPassword = await bcrypt.hash(body.password, 10);

    // 3. Tentukan format Role (harus huruf kapital sesuai Enum Prisma)
    const userRole = body.role === 'pemilik' ? 'PEMILIK' : body.role === 'penjaga' ? 'PENJAGA' : 'PENGHUNI';

    // 4. Simpan Data ke Tabel User
    const newUser = await prisma.user.create({
      data: {
        nama: body.nama,
        email: body.email,
        password: hashedPassword,
        no_hp: body.nohp,
        role: userRole,
        
        // Data Pribadi (Semua Role)
        jenis_kelamin: body.jenisKelamin,
        tanggal_lahir: body.tanggalLahir,
        pekerjaan: body.pekerjaan,
        asal_kota: body.asalKota,
        alamat_asal: body.alamat,
        kontak_darurat_nama: body.kontakDaruratNama,
        kontak_darurat_hp: body.kontakDaruratHp,

        // Data Penjaga
        pengalaman_kerja: body.pengalamanKerja,
        jadwal_kerja: body.jadwalKerja,
        catatan_pendaftaran: body.catatanPemilik,
        kode_referral: body.kodeReferral,
        area_pilihan_id: body.selectedArea,

        // Data Penghuni
        kamar_pilihan_id: body.selectedRoom,
      }
    });

    // 5. JIKA PEMILIK: Simpan juga ke Tabel Properti
    if (userRole === 'PEMILIK') {
      await prisma.properti.create({
        data: {
          pemilikId: newUser.id,
          nama_properti: body.namaProperti,
          jumlah_kamar: body.jumlahKamarProperti ? parseInt(body.jumlahKamarProperti) : 0,
          npwp: body.npwp,
          alamat_properti: body.alamatProperti,
          tipe_kamar: body.tipeKamarTersedia,
          harga_sewa_mulai: body.hargaSewaMulai,
          nomor_rekening: body.nomorRekening,
          nama_pemilik_rek: body.namaPemilikRekening,
        }
      });
    }

    // 6. JIKA PENGHUNI: Ubah status kamar menjadi DISEWA
    if (userRole === 'PENGHUNI' && body.selectedRoom) {
      await prisma.room.update({
        where: { id: body.selectedRoom },
        data: { status: 'DISEWA' } // <--- Ini yang akan membuat kamarnya berstatus DISEWA otomatis
      });
    }

    return NextResponse.json({ success: true, message: "Pendaftaran Berhasil!" }, { status: 201 });

  } catch (error) {
    console.error("Gagal mendaftar:", error);
    return NextResponse.json({ success: false, message: "Terjadi kesalahan server saat mendaftar." }, { status: 500 });
  }
}