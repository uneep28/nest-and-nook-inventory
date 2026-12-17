// Login contoh: satu akun demo, tanpa server. Bukan pengaman sungguhan.
export interface Pengguna {
  nama: string;
  email: string;
  telepon: string;
  alamat: string;
}

export const AKUN_DEMO = {
  email: "demo@rumah.id",
  sandi: "rumah123",
} as const;

const PROFIL_DEMO: Pengguna = {
  nama: "Adelia Nurwahyuni",
  email: AKUN_DEMO.email,
  telepon: "0812-3456-7890",
  alamat: "Jl. Melati No. 12, Makassar",
};

export function periksaLogin(email: string, sandi: string): Pengguna | null {
  if (email.trim().toLowerCase() === AKUN_DEMO.email && sandi === AKUN_DEMO.sandi) {
    return PROFIL_DEMO;
  }
  return null;
}
