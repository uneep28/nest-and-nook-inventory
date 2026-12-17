import { describe, expect, it } from "vitest";
import { AKUN_DEMO, periksaLogin } from "@/lib/demo-auth";
import { hitungRingkasan, type Barang } from "@/lib/inventory";

const barang = (over: Partial<Barang>): Barang => ({
  id: "x",
  nama: "Uji",
  kategori: "Perabot",
  ruangan: "Dapur",
  jumlah: 1,
  harga: 1000,
  kondisi: "Baik",
  tanggalBeli: "2026-01-01",
  garansiSampai: null,
  ...over,
});

describe("login contoh", () => {
  it("menerima akun demo dan menolak sandi salah", () => {
    expect(periksaLogin(AKUN_DEMO.email, AKUN_DEMO.sandi)?.email).toBe(AKUN_DEMO.email);
    expect(periksaLogin(AKUN_DEMO.email, "salah")).toBeNull();
    expect(periksaLogin("orang@lain.id", AKUN_DEMO.sandi)).toBeNull();
  });
});

describe("ringkasan inventaris", () => {
  it("nilai total = jumlah x harga per unit, dan menghitung barang bermasalah", () => {
    const r = hitungRingkasan([
      barang({ id: "a", jumlah: 2, harga: 500000 }),
      barang({ id: "b", jumlah: 3, harga: 20000, kondisi: "Rusak" }),
      barang({ id: "c", jumlah: 1, harga: 100000, kondisi: "Perlu Perbaikan" }),
    ]);
    expect(r).toEqual({ jenis: 3, unit: 6, nilai: 1160000, perluPerhatian: 2 });
  });
});
