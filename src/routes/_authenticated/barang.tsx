import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { FormEvent } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { KondisiBadge } from "@/components/kondisi-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useInventory } from "@/hooks/use-inventory";
import {
  KATEGORI,
  KONDISI,
  RUANGAN,
  formatRupiah,
  type Barang,
  type Kategori,
  type Kondisi,
  type Ruangan,
} from "@/lib/inventory";

export const Route = createFileRoute("/_authenticated/barang")({
  validateSearch: (s: Record<string, unknown>): { q?: string; kategori?: string } => {
    const hasil: { q?: string; kategori?: string } = {};
    const q = s["q"];
    const kategori = s["kategori"];
    if (typeof q === "string" && q) hasil.q = q;
    if (typeof kategori === "string" && kategori) hasil.kategori = kategori;
    return hasil;
  },
  head: () => ({
    meta: [
      { title: "Daftar Barang — Inventaris Rumah" },
      { name: "description", content: "Cari, tambah, ubah, dan hapus barang rumah tangga Anda." },
      { property: "og:title", content: "Daftar Barang — Inventaris Rumah" },
      { property: "og:description", content: "Cari, tambah, ubah, dan hapus barang rumah tangga Anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DaftarBarang,
});

interface FormBarang {
  id: string | null;
  nama: string;
  kategori: Kategori;
  ruangan: Ruangan;
  jumlah: string;
  harga: string;
  kondisi: Kondisi;
  tanggalBeli: string;
  garansiSampai: string;
}

const KOSONG: FormBarang = {
  id: null,
  nama: "",
  kategori: "Elektronik",
  ruangan: "Ruang Tamu",
  jumlah: "1",
  harga: "",
  kondisi: "Baik",
  tanggalBeli: "",
  garansiSampai: "",
};

const KELAS_SELECT =
  "h-10 w-full rounded-md border border-input bg-card px-3 text-sm outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40";

function DaftarBarang() {
  const { items, simpan, hapus } = useInventory();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [form, setForm] = useState<FormBarang | null>(null);

  const q = search.q ?? "";
  const kategori = search.kategori ?? "";
  const tampil = items.filter(
    (b) =>
      (!kategori || b.kategori === kategori) &&
      (!q || `${b.nama} ${b.ruangan}`.toLowerCase().includes(q.toLowerCase())),
  );

  function ubahFilter(kunci: "q" | "kategori", nilai: string) {
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next = { ...prev };
        if (nilai) next[kunci] = nilai;
        else delete next[kunci];
        return next;
      },
    });
  }

  function kirim(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    const jumlah = Number(form.jumlah);
    const harga = Number(form.harga);
    if (!form.nama.trim() || !(jumlah >= 1) || !(harga >= 0) || !form.tanggalBeli) {
      toast.error("Lengkapi nama, jumlah, harga, dan tanggal beli.");
      return;
    }
    simpan({
      id: form.id ?? crypto.randomUUID(),
      nama: form.nama.trim(),
      kategori: form.kategori,
      ruangan: form.ruangan,
      jumlah: Math.floor(jumlah),
      harga,
      kondisi: form.kondisi,
      tanggalBeli: form.tanggalBeli,
      garansiSampai: form.garansiSampai || null,
    });
    toast.success(form.id ? "Barang diperbarui" : "Barang ditambahkan");
    setForm(null);
  }

  function bukaUbah(b: Barang) {
    setForm({
      id: b.id,
      nama: b.nama,
      kategori: b.kategori,
      ruangan: b.ruangan,
      jumlah: String(b.jumlah),
      harga: String(b.harga),
      kondisi: b.kondisi,
      tanggalBeli: b.tanggalBeli,
      garansiSampai: b.garansiSampai ?? "",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-primary">Barang</p>
          <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Daftar barang</h1>
          <p className="mt-2 text-muted-foreground">
            Menampilkan {tampil.length} dari {items.length} barang.
          </p>
        </div>
        <Button onClick={() => setForm(KOSONG)} className="h-11">
          <Plus className="size-4" aria-hidden />
          Tambah barang
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            aria-label="Cari barang"
            placeholder="Cari nama barang atau ruangan…"
            className="h-10 bg-card pl-9"
            value={q}
            onChange={(e) => ubahFilter("q", e.target.value)}
          />
        </div>
        <select
          aria-label="Saring kategori"
          className={KELAS_SELECT}
          value={kategori}
          onChange={(e) => ubahFilter("kategori", e.target.value)}
        >
          <option value="">Semua kategori</option>
          {KATEGORI.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full min-w-[46rem] text-sm">
          <thead className="border-b bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">Barang</th>
              <th className="px-4 py-3 font-semibold">Ruangan</th>
              <th className="px-4 py-3 text-right font-semibold">Jumlah</th>
              <th className="px-4 py-3 text-right font-semibold">Nilai</th>
              <th className="px-4 py-3 font-semibold">Kondisi</th>
              <th className="px-4 py-3 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {tampil.map((b) => (
              <tr key={b.id} className="hover:bg-muted/40">
                <td className="px-4 py-3">
                  <p className="font-medium">{b.nama}</p>
                  <p className="text-xs text-muted-foreground">{b.kategori}</p>
                </td>
                <td className="px-4 py-3">{b.ruangan}</td>
                <td className="px-4 py-3 text-right">{b.jumlah}</td>
                <td className="px-4 py-3 text-right font-medium">
                  {formatRupiah(b.jumlah * b.harga)}
                </td>
                <td className="px-4 py-3">
                  <KondisiBadge kondisi={b.kondisi} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Ubah ${b.nama}`}
                      onClick={() => bukaUbah(b)}
                    >
                      <Pencil className="size-4" aria-hidden />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Hapus ${b.nama}`}
                      className="text-destructive hover:text-destructive"
                      onClick={() => {
                        hapus(b.id);
                        toast.success(`${b.nama} dihapus`);
                      }}
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {tampil.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                  Tidak ada barang yang cocok.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <Dialog open={form !== null} onOpenChange={(buka) => (buka ? null : setForm(null))}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{form?.id ? "Ubah barang" : "Tambah barang"}</DialogTitle>
            <DialogDescription>Isi rincian barang di bawah ini.</DialogDescription>
          </DialogHeader>
          {form ? (
            <form onSubmit={kirim} className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="nama">Nama barang</Label>
                <Input
                  id="nama"
                  required
                  maxLength={80}
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="kategori">Kategori</Label>
                <select
                  id="kategori"
                  className={KELAS_SELECT}
                  value={form.kategori}
                  onChange={(e) => setForm({ ...form, kategori: e.target.value as Kategori })}
                >
                  {KATEGORI.map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ruangan">Ruangan</Label>
                <select
                  id="ruangan"
                  className={KELAS_SELECT}
                  value={form.ruangan}
                  onChange={(e) => setForm({ ...form, ruangan: e.target.value as Ruangan })}
                >
                  {RUANGAN.map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="jumlah">Jumlah</Label>
                <Input
                  id="jumlah"
                  type="number"
                  min={1}
                  required
                  value={form.jumlah}
                  onChange={(e) => setForm({ ...form, jumlah: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="harga">Harga per unit (Rp)</Label>
                <Input
                  id="harga"
                  type="number"
                  min={0}
                  required
                  value={form.harga}
                  onChange={(e) => setForm({ ...form, harga: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="kondisi">Kondisi</Label>
                <select
                  id="kondisi"
                  className={KELAS_SELECT}
                  value={form.kondisi}
                  onChange={(e) => setForm({ ...form, kondisi: e.target.value as Kondisi })}
                >
                  {KONDISI.map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tanggalBeli">Tanggal beli</Label>
                <Input
                  id="tanggalBeli"
                  type="date"
                  required
                  value={form.tanggalBeli}
                  onChange={(e) => setForm({ ...form, tanggalBeli: e.target.value })}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="garansi">Garansi sampai (opsional)</Label>
                <Input
                  id="garansi"
                  type="date"
                  value={form.garansiSampai}
                  onChange={(e) => setForm({ ...form, garansiSampai: e.target.value })}
                />
              </div>
              <DialogFooter className="sm:col-span-2">
                <Button type="button" variant="outline" onClick={() => setForm(null)}>
                  Batal
                </Button>
                <Button type="submit">Simpan</Button>
              </DialogFooter>
            </form>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
