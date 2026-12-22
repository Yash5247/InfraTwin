"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { evidenceCategories, type EvidenceCategory } from "@/data/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function EvidenceImage({ item, thumbnail = false }: {
  item: EvidenceCategory;
  thumbnail?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (!item.src || failed) {
    return failed ? <p className="text-xs text-slate-400">Image unavailable; the recorded result is stated below.</p> : null;
  }
  return (
    <Image
      src={item.src}
      alt={item.alt ?? item.title}
      width={item.width ?? 1200}
      height={item.height ?? 800}
      unoptimized
      onError={() => setFailed(true)}
      className={cn("w-full rounded-md border border-slate-700 bg-white object-contain", thumbnail ? "max-h-44 object-top" : "max-h-[65vh]")}
    />
  );
}

export function EvidenceGallery() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<EvidenceCategory | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = filter === "all"
    ? evidenceCategories
    : evidenceCategories.filter((c) => c.id === filter);

  const open = (item: EvidenceCategory) => {
    setActive(item);
    dialog.current?.showModal();
  };

  return (
    <div>
      <p className="text-sm text-slate-400">
        Original lab screenshots are shown where available. Entries without an image use recorded engineering evidence, not simulated screenshots.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" aria-label="Evidence category">
        {[{ id: "all", title: "All" }, ...evidenceCategories].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={cn("rounded-full border px-3 py-1 text-xs",
              filter === c.id ? "border-cyan-500 text-cyan-200" : "border-slate-700 text-slate-400")}
          >
            {c.title}
          </button>
        ))}
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => open(item)}
              className="panel h-full w-full rounded-lg p-4 text-left hover:border-slate-500"
            >
              <Badge tone={item.src ? "emerald" : "slate"}>
                {item.src ? "Original screenshot" : "Recorded result"}
              </Badge>
              <h3 className="mt-3 font-medium">{item.title}</h3>
              {item.src && <div className="mt-3"><EvidenceImage item={item} thumbnail /></div>}
              <p className="mt-2 text-sm text-slate-400">{item.caption}</p>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        aria-labelledby="evidence-title"
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-auto rounded-lg border border-slate-700 bg-[#0d1424] p-5 text-slate-100 backdrop:bg-black/75"
      >
        {active && (
          <>
            <div className="flex items-center justify-between gap-3">
              <h2 id="evidence-title" className="text-lg font-semibold">{active.title}</h2>
              <Button variant="secondary" onClick={() => dialog.current?.close()}>Close</Button>
            </div>
            {active.src && <div className="mt-4"><EvidenceImage key={active.id} item={active} /></div>}
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{active.caption}</p>
          </>
        )}
      </dialog>
    </div>
  );
}
