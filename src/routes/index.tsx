import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Boxes, ShieldCheck, Wallet } from "lucide-react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { AKUN_DEMO } from "@/lib/demo-auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Masuk — Inventaris Rumah" },
      {
        name: "description",
        content: "Masuk untuk mencatat dan memantau semua barang rumah tangga Anda.",
      },
      { property: "og:title", content: "Masuk — Inventaris Rumah" },
      {
        property: "og:description",
        content: "Masuk untuk mencatat dan memantau semua barang rumah tangga Anda.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

const KEUNGGULAN = [
  { ikon: Boxes, teks: "Semua barang tercatat per ruangan dan kategori" },
  { ikon: Wallet, teks: "Nilai total isi rumah selalu terlihat" },
  { ikon: ShieldCheck, teks: "Pengingat garansi dan barang yang perlu diperbaiki" },
];

function LoginPage() {
  const { user, ready, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [sandi, setSandi] = useState("");
  const [galat, setGalat] = useState<string | null>(null);

  useEffect(() => {
    if (ready && user) void navigate({ to: "/beranda" });
  }, [ready, user, navigate]);

  function kirim(e: FormEvent) {
    e.preventDefault();
    if (!login(email, sandi)) {
      setGalat("Email atau kata sandi salah. Gunakan akun demo di bawah.");
    }
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden overflow-hidden bg-forest p-12 text-forest-foreground lg:flex lg:flex-col lg:justify-between">
        <Brand />
        <div>
          <h1 className="max-w-md text-5xl font-semibold leading-[1.1]">
            Tahu persis apa saja yang ada di rumah Anda.
          </h1>
          <ul className="mt-10 space-y-4">
            {KEUNGGULAN.map(({ ikon: Ikon, teks }) => (
              <li key={teks} className="flex items-center gap-3 text-forest-muted">
                <Ikon className="size-5 shrink-0 text-forest-foreground" aria-hidden />
                <span>{teks}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-forest-muted">Versi prototipe dengan data contoh.</p>
        <div
          aria-hidden
          className="absolute -right-24 -top-24 size-80 rounded-full bg-primary/25 blur-3xl"
        />
      </section>

      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-10 lg:hidden">
            <Brand />
          </div>
          <h2 className="text-3xl font-semibold">Selamat datang</h2>
          <p className="mt-2 text-muted-foreground">Masuk untuk membuka inventaris rumah Anda.</p>

          <form onSubmit={kirim} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sandi">Kata sandi</Label>
              <Input
                id="sandi"
                type="password"
                autoComplete="current-password"
                required
                value={sandi}
                onChange={(e) => setSandi(e.target.value)}
              />
            </div>
            {galat ? (
              <p role="alert" className="text-sm font-medium text-destructive">
                {galat}
              </p>
            ) : null}
            <Button type="submit" className="h-11 w-full text-base" disabled={!ready}>
              Masuk
            </Button>
          </form>

          <div className="mt-8 rounded-xl border bg-card p-4 text-sm">
            <p className="font-semibold">Akun demo</p>
            <p className="mt-1 text-muted-foreground">
              Email: <span className="font-medium text-foreground">{AKUN_DEMO.email}</span>
              <br />
              Kata sandi: <span className="font-medium text-foreground">{AKUN_DEMO.sandi}</span>
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={() => {
                setEmail(AKUN_DEMO.email);
                setSandi(AKUN_DEMO.sandi);
                setGalat(null);
              }}
            >
              Isi otomatis
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
