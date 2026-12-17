import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { periksaLogin, type Pengguna } from "@/lib/demo-auth";

const KUNCI = "inventaris-rumah:sesi";

interface AuthValue {
  user: Pengguna | null;
  /** false sampai sesi tersimpan selesai dibaca di browser */
  ready: boolean;
  login: (email: string, sandi: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Pengguna | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KUNCI);
      if (raw) setUser(JSON.parse(raw) as Pengguna);
    } catch {
      window.localStorage.removeItem(KUNCI);
    }
    setReady(true);
  }, []);

  const login = useCallback((email: string, sandi: string) => {
    const p = periksaLogin(email, sandi);
    if (!p) return false;
    window.localStorage.setItem(KUNCI, JSON.stringify(p));
    setUser(p);
    return true;
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(KUNCI);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, ready, login, logout }), [user, ready, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
