import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="border-b border-slate-800 bg-[#0a101c]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {eyebrow ? (
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-400/90">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-slate-300">{description}</p>
        {actions ? <div className="mt-5 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}
