"use client";

import { useEffect, useMemo, useState } from "react";
import { evidenceCategories } from "@/data/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function EvidenceGallery() {
  const [filter, setFilter] = useState<string>("all");
  const [open, setOpen] = useState<string | null>(null);
  const items = useMemo(
    () =>
      filter === "all"
        ? evidenceCategories
        : evidenceCategories.filter((c) => c.id === filter),
    [filter],
  );
  const active = evidenceCategories.find((c) => c.id === open) ?? null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div>
      <p className="text-sm text-slate-400">
        The cloned repository contains no files under <code>docs/screenshots/</code>{" "}
        or other image directories. This gallery therefore presents verified
        textual evidence rather than generated pictures of dashboards or test
        output.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <FilterChip
          label="All"
          active={filter === "all"}
          onClick={() => setFilter("all")}
        />
        {evidenceCategories.map((c) => (
          <FilterChip
            key={c.id}
            label={c.title}
            active={filter === c.id}
            onClick={() => setFilter(c.id)}
          />
        ))}
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setOpen(item.id)}
              className="panel h-full w-full rounded-lg p-4 text-left hover:border-slate-500"
            >
              <Badge tone="slate">No screenshot in repo</Badge>
              <h3 className="mt-3 font-medium">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.caption}</p>
            </button>
          </li>
        ))}
      </ul>

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="evidence-title"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-auto rounded-lg border border-slate-700 bg-[#0d1424] p-5">
            <h2 id="evidence-title" className="text-lg font-semibold">
              {active.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {active.caption}
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Alternative text is omitted because there is no image asset.
              Adding a PNG under <code>public/evidence/</code> and a matching
              entry in <code>src/data/project.ts</code> will enable a real
              lightbox.
            </p>
            <Button className="mt-4" variant="secondary" onClick={() => setOpen(null)}>
              Close
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-xs",
        active ? "border-cyan-500 text-cyan-200" : "border-slate-700 text-slate-400",
      )}
    >
      {label}
    </button>
  );
}
