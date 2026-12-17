import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { DATA_CONTOH, type Barang } from "@/lib/inventory";

interface InventoryValue {
  items: Barang[];
  simpan: (b: Barang) => void;
  hapus: (id: string) => void;
}

const InventoryContext = createContext<InventoryValue | null>(null);

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Barang[]>(DATA_CONTOH);

  const simpan = useCallback((b: Barang) => {
    setItems((prev) =>
      prev.some((x) => x.id === b.id) ? prev.map((x) => (x.id === b.id ? b : x)) : [b, ...prev],
    );
  }, []);

  const hapus = useCallback((id: string) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const value = useMemo(() => ({ items, simpan, hapus }), [items, simpan, hapus]);
  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory(): InventoryValue {
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error("useInventory harus dipakai di dalam InventoryProvider");
  return ctx;
}
