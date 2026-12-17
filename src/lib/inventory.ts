export const KATEGORI = [
  "Elektronik",
  "Perabot",
  "Peralatan Dapur",
  "Peralatan Kebersihan",
  "Perkakas",
  "Tekstil",
] as const;

export const RUANGAN = [
  "Ruang Tamu",
  "Dapur",
  "Kamar Tidur",
  "Kamar Mandi",
  "Gudang",
  "Teras",
] as const;

export const KONDISI = ["Baik", "Perlu Perbaikan", "Rusak"] as const;

export type Kategori = (typeof KATEGORI)[number];
export type Ruangan = (typeof RUANGAN)[number];
export type Kondisi = (typeof KONDISI)[number];

export interface Barang {
  id: string;
  nama: string;
  kategori: Kategori;
  ruangan: Ruangan;
  jumlah: number;
  /** Harga per unit dalam rupiah */
  harga: number;
  kondisi: Kondisi;
  tanggalBeli: string;
  garansiSampai: string | null;
}

export const DATA_CONTOH: Barang[] = [
  { id: "b01", nama: "Kulkas 2 Pintu", kategori: "Elektronik", ruangan: "Dapur", jumlah: 1, harga: 4850000, kondisi: "Baik", tanggalBeli: "2025-03-14", garansiSampai: "2027-03-14" },
  { id: "b02", nama: "Televisi LED 43 inci", kategori: "Elektronik", ruangan: "Ruang Tamu", jumlah: 1, harga: 3999000, kondisi: "Baik", tanggalBeli: "2025-01-20", garansiSampai: "2027-01-20" },
  { id: "b03", nama: "Mesin Cuci Bukaan Atas", kategori: "Elektronik", ruangan: "Kamar Mandi", jumlah: 1, harga: 2750000, kondisi: "Perlu Perbaikan", tanggalBeli: "2023-08-02", garansiSampai: null },
  { id: "b04", nama: "Rice Cooker 1,8 L", kategori: "Peralatan Dapur", ruangan: "Dapur", jumlah: 1, harga: 425000, kondisi: "Baik", tanggalBeli: "2026-02-11", garansiSampai: "2027-02-11" },
  { id: "b05", nama: "Kompor Gas 2 Tungku", kategori: "Peralatan Dapur", ruangan: "Dapur", jumlah: 1, harga: 680000, kondisi: "Baik", tanggalBeli: "2024-06-30", garansiSampai: null },
  { id: "b06", nama: "Set Panci Stainless", kategori: "Peralatan Dapur", ruangan: "Dapur", jumlah: 5, harga: 135000, kondisi: "Baik", tanggalBeli: "2024-11-05", garansiSampai: null },
  { id: "b07", nama: "Piring Keramik", kategori: "Peralatan Dapur", ruangan: "Dapur", jumlah: 24, harga: 18000, kondisi: "Baik", tanggalBeli: "2024-04-18", garansiSampai: null },
  { id: "b08", nama: "Sofa 3 Dudukan", kategori: "Perabot", ruangan: "Ruang Tamu", jumlah: 1, harga: 5200000, kondisi: "Baik", tanggalBeli: "2024-09-09", garansiSampai: null },
  { id: "b09", nama: "Meja Tamu Kayu Jati", kategori: "Perabot", ruangan: "Ruang Tamu", jumlah: 1, harga: 1450000, kondisi: "Baik", tanggalBeli: "2024-09-09", garansiSampai: null },
  { id: "b10", nama: "Ranjang Queen + Kasur", kategori: "Perabot", ruangan: "Kamar Tidur", jumlah: 2, harga: 3600000, kondisi: "Baik", tanggalBeli: "2023-12-01", garansiSampai: null },
  { id: "b11", nama: "Lemari Pakaian 3 Pintu", kategori: "Perabot", ruangan: "Kamar Tidur", jumlah: 2, harga: 2150000, kondisi: "Perlu Perbaikan", tanggalBeli: "2023-12-01", garansiSampai: null },
  { id: "b12", nama: "AC 1 PK", kategori: "Elektronik", ruangan: "Kamar Tidur", jumlah: 2, harga: 3350000, kondisi: "Baik", tanggalBeli: "2026-01-08", garansiSampai: "2027-01-08" },
  { id: "b13", nama: "Kipas Angin Berdiri", kategori: "Elektronik", ruangan: "Ruang Tamu", jumlah: 2, harga: 310000, kondisi: "Rusak", tanggalBeli: "2022-05-22", garansiSampai: null },
  { id: "b14", nama: "Penyedot Debu", kategori: "Peralatan Kebersihan", ruangan: "Gudang", jumlah: 1, harga: 890000, kondisi: "Baik", tanggalBeli: "2025-12-28", garansiSampai: "2026-12-28" },
  { id: "b15", nama: "Sapu & Pel Lantai", kategori: "Peralatan Kebersihan", ruangan: "Gudang", jumlah: 3, harga: 65000, kondisi: "Baik", tanggalBeli: "2026-07-15", garansiSampai: null },
  { id: "b16", nama: "Kotak Perkakas Lengkap", kategori: "Perkakas", ruangan: "Gudang", jumlah: 1, harga: 540000, kondisi: "Baik", tanggalBeli: "2024-02-17", garansiSampai: null },
  { id: "b17", nama: "Bor Listrik", kategori: "Perkakas", ruangan: "Gudang", jumlah: 1, harga: 720000, kondisi: "Baik", tanggalBeli: "2025-10-03", garansiSampai: "2026-10-03" },
  { id: "b18", nama: "Tangga Lipat Aluminium", kategori: "Perkakas", ruangan: "Gudang", jumlah: 1, harga: 610000, kondisi: "Baik", tanggalBeli: "2024-02-17", garansiSampai: null },
  { id: "b19", nama: "Sprei & Sarung Bantal", kategori: "Tekstil", ruangan: "Kamar Tidur", jumlah: 6, harga: 185000, kondisi: "Baik", tanggalBeli: "2026-05-04", garansiSampai: null },
  { id: "b20", nama: "Gorden Blackout", kategori: "Tekstil", ruangan: "Ruang Tamu", jumlah: 4, harga: 220000, kondisi: "Baik", tanggalBeli: "2025-06-19", garansiSampai: null },
  { id: "b21", nama: "Handuk Mandi", kategori: "Tekstil", ruangan: "Kamar Mandi", jumlah: 8, harga: 75000, kondisi: "Baik", tanggalBeli: "2026-08-23", garansiSampai: null },
  { id: "b22", nama: "Kursi Teras Rotan", kategori: "Perabot", ruangan: "Teras", jumlah: 2, harga: 475000, kondisi: "Perlu Perbaikan", tanggalBeli: "2023-04-10", garansiSampai: null },
];

export function nilaiBarang(b: Barang): number {
  return b.jumlah * b.harga;
}

export interface Ringkasan {
  jenis: number;
  unit: number;
  nilai: number;
  perluPerhatian: number;
}

export function hitungRingkasan(items: Barang[]): Ringkasan {
  return {
    jenis: items.length,
    unit: items.reduce((t, b) => t + b.jumlah, 0),
    nilai: items.reduce((t, b) => t + nilaiBarang(b), 0),
    perluPerhatian: items.filter((b) => b.kondisi !== "Baik").length,
  };
}

export interface Kelompok {
  nama: string;
  jenis: number;
  unit: number;
  nilai: number;
}

export function kelompokkan(
  items: Barang[],
  daftar: readonly string[],
  ambil: (b: Barang) => string,
): Kelompok[] {
  return daftar.map((nama) => {
    const isi = items.filter((b) => ambil(b) === nama);
    const r = hitungRingkasan(isi);
    return { nama, jenis: r.jenis, unit: r.unit, nilai: r.nilai };
  });
}

export function formatRupiah(n: number): string {
  return "Rp" + new Intl.NumberFormat("id-ID").format(n);
}

export function formatTanggal(s: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(s));
}
