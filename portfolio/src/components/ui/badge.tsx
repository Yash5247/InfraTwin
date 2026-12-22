import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  tone = "slate",
  children,
}: {
  className?: string;
  tone?: "slate" | "emerald" | "amber" | "red" | "cyan";
  children: ReactNode;
}) {
  const tones = {
    slate: "border-slate-600 text-slate-300 bg-slate-800/60",
    emerald: "border-emerald-700/70 text-emerald-300 bg-emerald-950/60",
    amber: "border-amber-700/70 text-amber-300 bg-amber-950/50",
    red: "border-red-700/70 text-red-300 bg-red-950/50",
    cyan: "border-cyan-700/70 text-cyan-300 bg-cyan-950/50",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium tracking-wide uppercase",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
