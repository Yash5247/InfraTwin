import { site } from "@/data/project";

export function LabDisclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <p
      className={
        compact
          ? "text-xs text-amber-200/90"
          : "rounded-md border border-amber-800/50 bg-amber-950/30 px-3 py-2 text-sm text-amber-100"
      }
    >
      {site.evidenceNote}
    </p>
  );
}
