import type { Kondisi } from "@/lib/inventory";
import { cn } from "@/lib/utils";

const GAYA: Record<Kondisi, string> = {
  Baik: "bg-success/12 text-success",
  "Perlu Perbaikan": "bg-warning/15 text-warning",
  Rusak: "bg-destructive/12 text-destructive",
};

export function KondisiBadge({ kondisi }: { kondisi: Kondisi }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold",
        GAYA[kondisi],
      )}
    >
      {kondisi}
    </span>
  );
}
