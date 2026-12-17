import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BrushCleaning,
  CookingPot,
  Hammer,
  Shirt,
  Sofa,
  Tv,
  type LucideIcon,
} from "lucide-react";
import { useInventory } from "@/hooks/use-inventory";
import {
  KATEGORI,
  RUANGAN,
  formatRupiah,
  hitungRingkasan,
  kelompokkan,
  type Kategori,
} from "@/lib/inventory";

export const Route = createFileRoute("/_authenticated/kategori")({
  head: () => ({
    meta: [
      { title: "Kategori — Inventaris Rumah" },
      { name: "description", content: "Lihat barang rumah tangga Anda per kategori dan per ruangan." },
      { property: "og:title", content: "Kategori — Inventaris Rumah" },
      { property: "og:description", content: "Lihat barang rumah tangga Anda per kategori dan per ruangan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HalamanKategori,
});

const IKON: Record<Kategori, LucideIcon> = {
  Elektronik: Tv,
  Perabot: Sofa,
  "Peralatan Dapur": CookingPot,
  "Peralatan Kebersihan": BrushCleaning,
  Perkakas: Hammer,
  Tekstil: Shirt,
};

function HalamanKategori() {
  const { items } = useInventory();
  const total = Math.max(1, hitungRingkasan(items).nilai);
  const perKategori = kelompokkan(items, KATEGORI, (b) => b.kategori);
  const perRuangan = kelompokkan(items, RUANGAN, (b) => b.ruangan);

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm font-medium text-primary">Kategori</p>
        <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Kategori & ruangan</h1>
        <p className="mt-2 text-muted-foreground">
          Pilih kategori untuk melihat barang di dalamnya.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {KATEGORI.map((nama) => {
          const k = perKategori.find((x) => x.nama === nama);
          const Ikon = IKON[nama];
          const persen = Math.round(((k?.nilai ?? 0) / total) * 100);
          return (
            <Link
              key={nama}
              to="/barang"
              search={{ kategori: nama }}
              className="group rounded-2xl border bg-card p-6 shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <Ikon className="size-6" aria-hidden />
                </span>
                <ArrowRight
                  className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden
                />
              </div>
              <h2 className="mt-5 text-xl font-semibold">{nama}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {k?.jenis ?? 0} jenis · {k?.unit ?? 0} unit
              </p>
              <p className="mt-4 font-display text-2xl font-semibold">
                {formatRupiah(k?.nilai ?? 0)}
              </p>
              <div className="mt-3 h-2 rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${persen}%` }} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{persen}% dari nilai total</p>
            </Link>
          );
        })}
      </div>

      <section>
        <h2 className="text-2xl font-semibold">Per ruangan</h2>
        <div className="mt-4 overflow-hidden rounded-2xl border bg-card">
          <ul className="divide-y">
            {perRuangan.map((k) => (
              <li
                key={k.nama}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{k.nama}</p>
                  <p className="text-sm text-muted-foreground">
                    {k.jenis} jenis · {k.unit} unit
                  </p>
                </div>
                <span className="font-semibold">{formatRupiah(k.nilai)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
