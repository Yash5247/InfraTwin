"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { incidentScenarios } from "@/data/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "running" | "complete";

const STEP_MS = 900;

export function IncidentLab() {
  const [activeId, setActiveId] = useState<(typeof incidentScenarios)[number]["id"]>(
    incidentScenarios[0].id,
  );
  const scenario = useMemo(
    () => incidentScenarios.find((s) => s.id === activeId) ?? incidentScenarios[0],
    [activeId],
  );
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (status !== "running") return;
    const delay = reduce ? 0 : STEP_MS;
    const t = window.setTimeout(() => {
      const next = Math.min(step + 1, scenario.steps.length - 1);
      setStep(next);
      if (next === scenario.steps.length - 1) setStatus("complete");
    }, delay);
    return () => window.clearTimeout(t);
  }, [status, step, scenario.steps.length, reduce]);

  const start = () => {
    setStep(0);
    setStatus("running");
  };

  const reset = () => {
    setStep(0);
    setStatus("idle");
  };

  const current = scenario.steps[status === "idle" ? 0 : step];
  const logs = scenario.steps.slice(0, status === "idle" ? 1 : step + 1);

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="space-y-2">
        {incidentScenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={activeId === s.id}
            onClick={() => {
              reset();
              setActiveId(s.id);
            }}
            className={cn(
              "w-full rounded-md border px-3 py-3 text-left text-sm",
              activeId === s.id
                ? "border-cyan-500 bg-cyan-950/30"
                : "border-slate-700 bg-slate-900/40 hover:border-slate-500",
            )}
          >
            <span className="block font-medium text-slate-100">{s.title}</span>
            <span className="mt-1 block text-xs text-slate-400">{s.recorded}</span>
          </button>
        ))}
      </aside>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="amber">Recorded / simulated replay</Badge>
          <Badge tone={status === "complete" ? "emerald" : "slate"}>
            {status === "idle"
              ? "Idle"
              : status === "running"
                ? "Replaying"
                : "Replay complete"}
          </Badge>
        </div>

        <p className="text-sm text-slate-300">{scenario.mechanism}</p>
        <p className="text-xs text-amber-200">
          Animation timing is not a newly measured recovery time. Recorded
          laboratory result: {scenario.recorded}. Controls never reach real
          infrastructure.
        </p>

        <div className="flex flex-wrap gap-2">
          <Button onClick={start} disabled={status === "running"}>
            Start simulation
          </Button>
          <Button variant="secondary" onClick={reset}>
            Reset
          </Button>
        </div>

        <StatusVisual scenarioId={scenario.id} step={status === "idle" ? 0 : step} />

        <ol className="space-y-2">
          {scenario.steps.map((s, i) => {
            const reached = status !== "idle" && i <= step;
            const currentStep = status !== "idle" && i === step;
            return (
              <li
                key={s.title}
                className={cn(
                  "rounded-md border px-3 py-2 text-sm",
                  currentStep
                    ? "border-cyan-500 bg-cyan-950/20"
                    : reached
                      ? "border-emerald-800/60 bg-emerald-950/20"
                      : "border-slate-800 text-slate-500",
                )}
              >
                <span className="font-mono text-[11px] text-slate-400">
                  Step {i + 1}
                </span>
                <p className="font-medium text-slate-100">{s.title}</p>
                <p className="text-slate-400">{s.detail}</p>
              </li>
            );
          })}
        </ol>

        <div className="rounded-md border border-slate-800 bg-black/30 p-3 font-mono text-xs text-emerald-200">
          <p className="mb-2 text-slate-500">Event log</p>
          {logs.map((l) => (
            <p key={l.log} className="border-t border-slate-800 py-1 first:border-t-0">
              {l.log}
            </p>
          ))}
        </div>

        <p className="text-sm text-slate-300" role="status" aria-live="polite">
          Current: <strong>{current?.title}</strong>
        </p>
      </div>
    </div>
  );
}

function StatusVisual({
  scenarioId,
  step,
}: {
  scenarioId: string;
  step: number;
}) {
  const recovering =
    (scenarioId === "pod-failure" && step >= 2 && step < 5) ||
    (scenarioId === "failed-deploy" && step >= 3 && step < 5) ||
    (scenarioId === "metrics-down" && step === 4) ||
    (scenarioId === "postgres-dr" && step >= 2 && step < 5);

  const failed =
    (scenarioId === "pod-failure" && step >= 1 && step < 5) ||
    (scenarioId === "failed-deploy" && step >= 2 && step < 4) ||
    (scenarioId === "metrics-down" && step >= 1 && step < 4) ||
    (scenarioId === "postgres-dr" && step >= 1 && step < 4);

  const tone: "emerald" | "amber" | "red" = recovering
    ? "amber"
    : failed
      ? "red"
      : "emerald";

  const label =
    step === 0
      ? "Baseline healthy"
      : recovering
        ? "Recovering"
        : failed
          ? "Degraded"
          : "Restored";

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
      {["CONTROL-01", "APP-01", "DB-01"].map((host) => {
        const affected =
          (scenarioId === "pod-failure" && host === "APP-01") ||
          (scenarioId === "failed-deploy" && host === "APP-01") ||
          (scenarioId === "metrics-down" && host === "APP-01") ||
          (scenarioId === "postgres-dr" && host === "DB-01");
        const hostTone = affected ? tone : "emerald";
        return (
          <div
            key={host}
            className={cn(
              "rounded-md border px-3 py-4 text-center text-sm",
              hostTone === "emerald" &&
                "border-emerald-800 bg-emerald-950/30 text-emerald-200",
              hostTone === "amber" &&
                "border-amber-700 bg-amber-950/30 text-amber-200",
              hostTone === "red" && "border-red-800 bg-red-950/30 text-red-200",
            )}
          >
            <p className="font-mono text-xs">{host}</p>
            <p className="mt-2 text-xs">{affected ? label : "Nominal"}</p>
          </div>
        );
      })}
    </div>
  );
}
