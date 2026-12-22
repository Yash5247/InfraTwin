"use client";

import { useState } from "react";
import {
  build18,
  buildHistory,
  deploySubprocesses,
  jenkinsStages,
  tests,
} from "@/data/project";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const timeline = [...jenkinsStages, ...deploySubprocesses];

export function PipelineView() {
  const [active, setActive] = useState(0);
  const item = timeline[active];

  return (
    <div className="space-y-8">
      <section className="panel rounded-lg p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-slate-400">
              Recorded Jenkins run
            </p>
            <h2 className="text-xl font-semibold">Build #{build18.number}</h2>
          </div>
          <Badge tone="emerald">{build18.status}</Badge>
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-4">
          <Stat label="Duration" value={build18.duration} />
          <Stat label="Passed" value={String(build18.testsPassed)} />
          <Stat label="Failed" value={String(build18.testsFailed)} />
          <Stat label="Skipped" value={String(build18.testsSkipped)} />
        </dl>
        <p className="mt-4 text-sm text-slate-400">
          Revision <code className="text-cyan-300">{build18.revision}</code>.{" "}
          {build18.note}
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Pipeline timeline</h2>
        <p className="mt-1 text-sm text-slate-400">
          Named Jenkins stages are labelled separately from conceptual
          subprocesses inside <code>scripts/ci-deploy.sh</code> and{" "}
          <code>kubernetes/rollout.sh</code>.
        </p>
        <ol className="mt-4 grid gap-2">
          {timeline.map((step, i) => (
            <li key={step.name}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={cn(
                  "flex w-full items-start gap-3 rounded-md border px-3 py-3 text-left",
                  active === i
                    ? "border-cyan-500 bg-cyan-950/20"
                    : "border-slate-800 hover:border-slate-600",
                )}
              >
                <span className="font-mono text-xs text-slate-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{step.name}</span>
                    <Badge tone={step.kind === "jenkins" ? "cyan" : "slate"}>
                      {step.kind === "jenkins"
                        ? "Jenkins stage"
                        : "Deploy subprocess"}
                    </Badge>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="panel mt-4 rounded-md p-4 text-sm text-slate-300">
          {item.detail}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Automated tests in build #18</h2>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {tests.map((t) => (
            <li
              key={t}
              className="flex min-w-0 items-start justify-between gap-2 rounded border border-slate-800 px-3 py-2 font-mono text-xs"
            >
              <span className="min-w-0 break-all">{t}</span>
              <Badge tone="emerald" className="shrink-0">passed</Badge>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Build and recovery history</h2>
        <p className="mt-1 text-sm text-slate-400">
          Only runs supported by repository documentation are listed. Earlier
          Jenkins numbers are not reconstructed.
        </p>
        <ul className="mt-4 space-y-3">
          {buildHistory.map((run) => (
            <li key={run.id} className="panel rounded-md p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-medium">{run.label}</h3>
                <Badge tone={run.status === "success" ? "emerald" : "amber"}>
                  {run.status === "success" ? "Successful" : "Recovered"}
                </Badge>
              </div>
              <p className="mt-2 text-sm text-slate-300">{run.detail}</p>
              <p className="mt-1 text-xs text-slate-500">{run.evidence}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate-400">
          Previous deployments failed when rollout or readiness verification
          failed. Recovery is <code>kubectl rollout undo</code> to the last
          healthy revision, then a second health check. CI still reports failure
          after a successful rollback so a bad candidate is not marked green.
        </p>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 text-lg font-semibold text-slate-100">{value}</dd>
    </div>
  );
}
