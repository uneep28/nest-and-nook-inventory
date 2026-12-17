import { Link, createFileRoute } from "@tanstack/react-router";
import { Boxes, Package, ShieldAlert, Wallet, Wrench } from "lucide-react";
import { KondisiBadge } from "@/components/kondisi-badge";
import { useAuth } from "@/hooks/use-auth";
import { useInventory } from "@/hooks/use-inventory";
import {
  RUANGAN,
  formatRupiah,
  formatTanggal,
  hitungRingkasan,
  kelompokkan,
} from "@/lib/inventory";

export const Route = createFileRoute("/_authenticated/beranda")({
  head: () => ({
    meta: [
      { title: "Beranda — Inventaris Rumah" },
      { name: "description", content: "Ringkasan jumlah, nilai, dan kondisi barang rumah tangga Anda." },
      { property: "og:title", content: "Beranda — Inventaris Rumah" },
      { property: "og:description", content: "Ringkasan jumlah, nilai, dan kondisi barang rumah tangga Anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Beranda,
});

const HARI_90 = 90 * 24 * 60 * 60 * 1000;

function Beranda() {
  const { user } = useAuth();
  const { items } = useInventory();
  const r = hitungRingkasan(items);
  const perRuangan = kelompokkan(items, RUANGAN, (b) => b.ruangan);
  const maks = Math.max(1, ...perRuangan.map((k) => k.nilai));
  const sekarang = Date.now();
  const garansi = items
    .filter((b) => {
      if (!b.garansiSampai) return false;
      const sisa = new Date(b.garansiSampai).getTime() - sekarang;
      return sisa >= 0 && sisa <= HARI_90;
    })
    .sort((a, b) => (a.garansiSampai ?? "").localeCompare(b.garansiSampai ?? ""));
  const bermasalah = items.filter((b) => b.kondisi !== "Baik");
  const terbaru = [...items].sort((a, b) => b.tanggalBeli.localeCompare(a.tanggalBeli)).slice(0, 5);

  const kartu = [
    { label: "Jenis barang", nilai: String(r.jenis), ikon: Package },
    { label: "Total unit", nilai: String(r.unit), ikon: Boxes },
    { label: "Nilai total", nilai: formatRupiah(r.nilai), ikon: Wallet },
    { label: "Perlu perhatian", nilai: String(r.perluPerhatian), ikon: Wrench },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-primary">Beranda</p>
        <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">
          Halo, {user?.nama.split(" ")[0] ?? "Anda"}
        </h1>
        <p className="mt-2 text-muted-foreground">Ini ringkasan isi rumah Anda hari ini.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kartu.map(({ label, nilai, ikon: Ikon }) => (
          <div key={label} className="rounded-2xl border bg-card p-5 shadow-soft">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground">
              <Ikon className="size-5" aria-hidden />
            </span>
            <p className="mt-4 text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 truncate font-display text-2xl font-semibold" data-testid={label}>
              {nilai}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-semibold">Nilai barang per ruangan</h2>
          <ul className="mt-6 space-y-4">
            {perRuangan.map((k) => (
              <li key={k.nama}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium">{k.nama}</span>
                  <span className="text-muted-foreground">
                    {k.unit} unit · {formatRupiah(k.nilai)}
                  </span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${(k.nilai / maks) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border bg-card p-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <ShieldAlert className="size-5 text-primary" aria-hidden />
            Garansi segera habis
          </h2>
          {garansi.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              Tidak ada garansi yang habis dalam 90 hari ke depan.
            </p>
          ) : (
            <ul className="mt-4 divide-y">
              {garansi.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="min-w-0 truncate font-medium">{b.nama}</span>
                  <span className="shrink-0 text-muted-foreground">
                    {b.garansiSampai ? formatTanggal(b.garansiSampai) : ""}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <h2 className="mt-8 text-xl font-semibold">Perlu perhatian</h2>
          <ul className="mt-4 divide-y">
            {bermasalah.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span className="min-w-0 truncate font-medium">{b.nama}</span>
                <KondisiBadge kondisi={b.kondisi} />
              </li>
            ))}
            {bermasalah.length === 0 ? (
              <li className="py-3 text-sm text-muted-foreground">Semua barang dalam kondisi baik.</li>
            ) : null}
          </ul>
        </section>
      </div>

      <section className="rounded-2xl border bg-card p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Pembelian terbaru</h2>
          <Link to="/barang" className="text-sm font-semibold text-primary hover:underline">
            Lihat semua
          </Link>
        </div>
        <ul className="mt-4 divide-y">
          {terbaru.map((b) => (
            <li
              key={b.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="truncate font-medium">{b.nama}</p>
                <p className="truncate text-muted-foreground">
                  {b.ruangan} · {formatTanggal(b.tanggalBeli)}
                </p>
              </div>
              <span className="font-semibold">{formatRupiah(b.jumlah * b.harga)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
