import { createFileRoute } from "@tanstack/react-router";
import { LogOut, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useInventory } from "@/hooks/use-inventory";
import { formatRupiah, hitungRingkasan } from "@/lib/inventory";

export const Route = createFileRoute("/_authenticated/profil")({
  head: () => ({
    meta: [
      { title: "Profil — Inventaris Rumah" },
      { name: "description", content: "Data akun dan anggota rumah Anda." },
      { property: "og:title", content: "Profil — Inventaris Rumah" },
      { property: "og:description", content: "Data akun dan anggota rumah Anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profil,
});

const ANGGOTA = [
  { nama: "Adelia Nurwahyuni", peran: "Pemilik akun" },
  { nama: "Rahmat Hidayat", peran: "Suami" },
  { nama: "Siti Aminah", peran: "Ibu" },
];

function inisial(nama: string): string {
  return nama
    .split(" ")
    .slice(0, 2)
    .map((k) => k.charAt(0))
    .join("")
    .toUpperCase();
}

function Profil() {
  const { user, logout } = useAuth();
  const { items } = useInventory();
  const r = hitungRingkasan(items);
  if (!user) return null;

  const kontak = [
    { ikon: Mail, label: "Email", nilai: user.email },
    { ikon: Phone, label: "Telepon", nilai: user.telepon },
    { ikon: MapPin, label: "Alamat", nilai: user.alamat },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-primary">Profil</p>
        <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Akun saya</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <section className="rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-4">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-forest font-display text-2xl font-semibold text-forest-foreground">
              {inisial(user.nama)}
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-semibold">{user.nama}</h2>
              <p className="text-sm text-muted-foreground">Pengguna</p>
            </div>
          </div>
          <dl className="mt-6 divide-y">
            {kontak.map(({ ikon: Ikon, label, nilai }) => (
              <div key={label} className="flex items-center gap-3 py-3.5">
                <Ikon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="truncate font-medium">{nilai}</dd>
                </div>
              </div>
            ))}
          </dl>
          <Button variant="outline" className="mt-6" onClick={logout}>
            <LogOut className="size-4" aria-hidden />
            Keluar
          </Button>
        </section>

        <div className="space-y-6">
          <section className="rounded-2xl bg-forest p-6 text-forest-foreground">
            <h2 className="text-xl font-semibold">Ringkasan rumah</h2>
            <dl className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-forest-muted">Jenis barang</dt>
                <dd className="font-display text-2xl font-semibold">{r.jenis}</dd>
              </div>
              <div>
                <dt className="text-sm text-forest-muted">Total unit</dt>
                <dd className="font-display text-2xl font-semibold">{r.unit}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-sm text-forest-muted">Nilai total</dt>
                <dd className="font-display text-2xl font-semibold">{formatRupiah(r.nilai)}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border bg-card p-6">
            <h2 className="text-xl font-semibold">Anggota rumah</h2>
            <ul className="mt-4 divide-y">
              {ANGGOTA.map((a) => (
                <li key={a.nama} className="flex items-center gap-3 py-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                    {inisial(a.nama)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{a.nama}</p>
                    <p className="text-sm text-muted-foreground">{a.peran}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
