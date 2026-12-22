"use client";

import dynamic from "next/dynamic";

const InfrastructureFlow = dynamic(
  () =>
    import("@/components/architecture/infrastructure-flow").then(
      (m) => m.InfrastructureFlow,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="panel flex h-96 items-center justify-center rounded-lg text-sm text-slate-400">
        Loading architecture diagram…
      </div>
    ),
  },
);

export function ArchitectureDiagram() {
  return <InfrastructureFlow />;
}
