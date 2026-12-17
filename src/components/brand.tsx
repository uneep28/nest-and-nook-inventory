import { House } from "lucide-react";

export function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
        <House className="size-5" aria-hidden />
      </span>
      <span className="font-display text-lg font-semibold leading-tight">Inventaris Rumah</span>
    </div>
  );
}
