import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { LayoutDashboard, LogOut, Package, Tags, UserRound } from "lucide-react";
import { Brand } from "@/components/brand";
import { useAuth } from "@/hooks/use-auth";

// Sesi login contoh hanya ada di browser, jadi pemeriksaan dilakukan setelah halaman dimuat.
export const Route = createFileRoute("/_authenticated")({
  component: AppLayout,
});

const MENU = [
  { to: "/beranda", label: "Beranda", ikon: LayoutDashboard },
  { to: "/barang", label: "Barang", ikon: Package },
  { to: "/kategori", label: "Kategori", ikon: Tags },
  { to: "/profil", label: "Profil", ikon: UserRound },
] as const;

function AppLayout() {
  const { user, ready, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && !user) void navigate({ to: "/" });
  }, [ready, user, navigate]);

  if (!ready || !user) {
    return (
      <div className="grid min-h-screen place-items-center text-muted-foreground">Memuat…</div>
    );
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col bg-forest p-5 text-forest-foreground lg:flex">
        <Brand />
        <nav aria-label="Menu utama" className="mt-10 flex flex-1 flex-col gap-1">
          {MENU.map(({ to, label, ikon: Ikon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-forest-muted transition-colors hover:bg-sidebar-accent hover:text-forest-foreground"
              activeProps={{ className: "bg-sidebar-accent text-forest-foreground" }}
            >
              <Ikon className="size-[18px]" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-sidebar-border pt-4">
          <p className="truncate text-sm font-semibold">{user.nama}</p>
          <p className="truncate text-xs text-forest-muted">{user.email}</p>
          <button
            type="button"
            onClick={logout}
            className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-forest-muted transition-colors hover:bg-sidebar-accent hover:text-forest-foreground"
          >
            <LogOut className="size-4" aria-hidden />
            Keluar
          </button>
        </div>
      </aside>

      <div className="min-w-0 pb-24 lg:pb-0">
        <header className="flex items-center justify-between border-b bg-card px-4 py-3 lg:hidden">
          <Brand />
          <button
            type="button"
            onClick={logout}
            aria-label="Keluar"
            className="grid size-10 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
          >
            <LogOut className="size-5" aria-hidden />
          </button>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
          <Outlet />
        </main>
      </div>

      <nav
        aria-label="Menu bawah"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-card lg:hidden"
      >
        {MENU.map(({ to, label, ikon: Ikon }) => (
          <Link
            key={to}
            to={to}
            className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-muted-foreground"
            activeProps={{ className: "text-primary" }}
          >
            <Ikon className="size-5" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
