import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// 1. Siapkan jalur koneksi ke alamat database
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// 2. Masukkan koneksi tersebut ke adapter Prisma
const adapter = new PrismaPg(pool);

// 3. Pasang adapter ke dalam PrismaClient
const prisma = new PrismaClient({ adapter });

export async function POST(request: Request) {
  // 1. Terima bungkusan dari kurir frontend
  const dataPesanan = await request.json();
  console.log("📦 Isi bungkusan dari kurir:", dataPesanan);
  // 2. Cari user di database berdasarkan email yang diketik
  const userDiDatabase = await prisma.user.findUnique({
    where: {
      email: dataPesanan.username
    }
  });

  // 3. Jika user TIDAK ADA di database sama sekali
  if (!userDiDatabase) {
    return new Response(
      JSON.stringify({ pesan: "Maaf, username atau password salah." }), 
      { status: 401 }
    );
  }

  // 4. JIKA USER ADA, mari kita cocokkan password-nya di sini!
  if (dataPesanan.password !== userDiDatabase.password) {
    return new Response(
      JSON.stringify({ pesan: "Maaf, username atau password salah." }), 
      { status: 401 }
    );
  }

  // 5. Jika lolos dari semua hadangan di atas, berarti login sukses!
  return new Response(
      JSON.stringify({ pesan: "Login Berhasil!" }), 
      { status: 200 }
  );
}