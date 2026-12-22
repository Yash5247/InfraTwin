"use client";

import { useMemo, useState } from "react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { alertRules, hosts, sampleLogs } from "@/data/project";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const servers = ["control-01", "app-01", "db-01"] as const;

function series(seed: number, base: number, amp: number) {
  return Array.from({ length: 24 }, (_, i) => ({
    t: i,
    v: Number((base + Math.sin((i + seed) / 3) * amp).toFixed(2)),
  }));
}

export function ObservabilityDashboard() {
  const [server, setServer] = useState<(typeof servers)[number]>("app-01");
  const hostIndex = servers.indexOf(server);
  const cpu = useMemo(() => series(hostIndex + 1, [24, 28, 16][hostIndex], 8), [hostIndex]);
  const mem = useMemo(() => series(hostIndex + 4, [52, 61, 35][hostIndex], 6), [hostIndex]);
  const rps = useMemo(() => series(2, 4.2, 1.4), []);
  const p95 = useMemo(() => series(6, 90, 25), []);

  return (
    <div className="space-y-6">
      <p className="rounded-md border border-amber-800/50 bg-amber-950/30 px-3 py-2 text-sm text-amber-100">
        Charts below are simulated traces for demonstration. They are visually
        hatched and labelled so they are not confused with the recorded
        benchmark table or Jenkins build #18.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          label="Metrics scrape"
          value="up = 1"
          note="Recorded: one pod target in infratwin-api-pods"
          measured
        />
        <Kpi
          label="API request rate"
          value="illustrative"
          note="Simulated series — not a live scrape"
        />
        <Kpi
          label="Server error rate"
          value="0% in load test"
          note="Recorded: 0 errors in 300 requests"
          measured
        />
        <Kpi
          label="P95 latency"
          value="52–405 ms"
          note="Recorded across concurrency 1 / 5 / 10"
          measured
        />
      </div>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Simulated request rate" data={rps} unit="rps" />
        <ChartCard title="Simulated P95 latency" data={p95} unit="ms" />
      </section>

      <section className="panel min-w-0 rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Infrastructure resources</h2>
          <div className="flex flex-wrap gap-2">
            {servers.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setServer(s)}
                aria-pressed={server === s}
                className={cn(
                  "rounded border px-2 py-1 font-mono text-xs",
                  server === s
                    ? "border-cyan-500 text-cyan-200"
                    : "border-slate-700 text-slate-400",
                )}
              >
                {hosts[s].name}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-sm text-slate-400">{hosts[server].summary}</p>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <ChartCard title={`Simulated CPU · ${server}`} data={cpu} unit="%" />
          <ChartCard title={`Simulated memory · ${server}`} data={mem} unit="%" />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="panel min-w-0 rounded-lg p-4">
          <h2 className="text-lg font-semibold">Application status</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <Row k="Deployment" v="infratwin-api" />
            <Row k="Probes" v="/health/live · /health/ready" />
            <Row k="Metrics path" v="/metrics via Nginx gateway" />
            <Row k="Pod discovery" v="Ready pods only; 1 pod verified" />
            <Row k="HPA" v="min 1 · max 2 · 50% CPU" />
          </ul>
        </div>
        <div className="panel min-w-0 rounded-lg p-4">
          <h2 className="text-lg font-semibold">Alert history</h2>
          <p className="mt-1 text-xs text-slate-500">
            Rule catalogue from monitoring templates. Incident drill verified
            firing and resolved for ApplicationMetricsDown. No live alert stream.
          </p>
          <ul className="mt-3 max-h-64 space-y-2 overflow-auto">
            {alertRules.map((r) => (
              <li
                key={r.name}
                className="flex items-start justify-between gap-3 border-b border-slate-800 pb-2 text-sm"
              >
                <span>
                  <span className="font-mono text-xs text-slate-200">
                    {r.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-400">
                    {r.summary}
                  </span>
                </span>
                <Badge tone={r.severity === "critical" ? "red" : "amber"}>
                  {r.severity}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel min-w-0 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Centralised log viewer</h2>
          <Badge tone="amber">Simulated lines</Badge>
        </div>
        <p className="mt-1 text-sm text-slate-400">
          Alloy tails systemd journals, drops collector noise, labels by server
          and unit, and writes to Loki. No log screenshots exist in the
          repository, so these lines are illustrative.
        </p>
        <div className="mt-3 overflow-auto rounded border border-slate-800 bg-black/40 font-mono text-xs">
          {sampleLogs.map((l) => (
            <div
              key={l.ts + l.message}
              className="grid grid-cols-[70px_90px_160px_1fr] gap-2 border-b border-slate-800 px-3 py-2 min-w-[640px]"
            >
              <span className="text-slate-500">{l.ts}</span>
              <span className="text-cyan-300">{l.server}</span>
              <span className="text-slate-400">{l.unit}</span>
              <span
                className={
                  l.level === "warn" ? "text-amber-200" : "text-emerald-200"
                }
              >
                {l.message}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel rounded-lg p-4 text-sm leading-relaxed text-slate-300">
        <h2 className="text-lg font-semibold text-white">How the stack fits</h2>
        <p className="mt-2">
          Prometheus scrapes node exporters and the application gateway, then
          evaluates alert rules. Alertmanager groups those alerts and posts
          firing and resolved events to the Python incident receiver. Grafana
          queries Prometheus for the application dashboard. Alloy collectors on
          each host ship journals to Loki so logs and metrics can be correlated
          by server label. None of these systems are queried by this website.
        </p>
      </section>
    </div>
  );
}

function Kpi({
  label,
  value,
  note,
  measured,
}: {
  label: string;
  value: string;
  note: string;
  measured?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border p-4",
        measured
          ? "border-slate-700 bg-[#0d1424]"
          : "border-dashed border-amber-800/60 bg-amber-950/10",
      )}
    >
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{note}</p>
      <Badge className="mt-2" tone={measured ? "emerald" : "amber"}>
        {measured ? "Measured" : "Simulated"}
      </Badge>
    </div>
  );
}

function ChartCard({
  title,
  data,
  unit,
}: {
  title: string;
  data: { t: number; v: number }[];
  unit: string;
}) {
  return (
    <div className="rounded-lg border border-dashed border-amber-800/50 bg-amber-950/10 p-3">
      <p className="text-sm text-slate-200">{title}</p>
      <p className="text-[11px] text-amber-200/90">Simulated · not live</p>
      <div className="mt-2 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="t" hide />
            <YAxis width={36} tick={{ fill: "#64748b", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: "#0b1220",
                border: "1px solid #334155",
                fontSize: 12,
              }}
              formatter={(value) => [`${value} ${unit}`, "value"]}
            />
            <Line
              type="monotone"
              dataKey="v"
              stroke="#22d3ee"
              dot={false}
              strokeWidth={1.5}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <li className="flex min-w-0 flex-wrap justify-between gap-2 border-b border-slate-800 pb-2">
      <span className="text-slate-400">{k}</span>
      <span className="min-w-0 break-words text-right text-slate-100">{v}</span>
    </li>
  );
}
