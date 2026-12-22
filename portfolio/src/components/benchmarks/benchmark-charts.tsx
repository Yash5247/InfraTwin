"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { benchmarks } from "@/data/project";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function BenchmarkCharts() {
  const [concurrency, setConcurrency] = useState<(typeof benchmarks)[number]["concurrency"]>(10);
  const selected = benchmarks.find((b) => b.concurrency === concurrency) ?? benchmarks[2];

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-400">
        Values are copied from <code>docs/test-results.md</code>. Methodology:{" "}
        <code>tests/performance/load_test.py</code> issues 100 HTTP requests per
        concurrency level with a thread pool against a supplied URL, records
        success and <code>perf_counter</code> latency, then prints throughput
        and percentiles. P99 is computed by the script but was not published in
        the validation document, so it is not shown.
      </p>

      <div className="flex flex-wrap gap-2">
        {benchmarks.map((b) => (
          <button
            key={b.concurrency}
            type="button"
            onClick={() => setConcurrency(b.concurrency)}
            aria-pressed={concurrency === b.concurrency}
            className={cn(
              "rounded border px-3 py-2 text-sm",
              concurrency === b.concurrency
                ? "border-cyan-500 bg-cyan-950/30"
                : "border-slate-700",
            )}
          >
            Concurrency {b.concurrency}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <Stat label="Requests" value={String(selected.requests)} />
        <Stat label="Errors" value={String(selected.errors)} />
        <Stat label="Throughput" value={`${selected.throughput.toFixed(2)} req/s`} />
        <Stat label="P95 latency" value={`${selected.p95.toFixed(2)} ms`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="panel rounded-lg p-4">
          <h2 className="text-sm font-medium">Throughput comparison</h2>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[...benchmarks]}>
                <CartesianGrid stroke="#1e293b" vertical={false} />
                <XAxis dataKey="concurrency" tick={{ fill: "#94a3b8" }} />
                <YAxis tick={{ fill: "#94a3b8" }} unit=" rps" width={64} />
                <Tooltip
                  contentStyle={{
                    background: "#0b1220",
                    border: "1px solid #334155",
                  }}
                />
                <Bar dataKey="throughput" fill="#22d3ee" radius={2} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel rounded-lg p-4">
          <h2 className="text-sm font-medium">P95 latency</h2>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[...benchmarks]}>
                <CartesianGrid stroke="#1e293b" vertical={false} />
                <XAxis dataKey="concurrency" tick={{ fill: "#94a3b8" }} />
                <YAxis tick={{ fill: "#94a3b8" }} unit=" ms" width={64} />
                <Tooltip
                  contentStyle={{
                    background: "#0b1220",
                    border: "1px solid #334155",
                  }}
                />
                <Bar dataKey="p95" fill="#34d399" radius={2} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="border-b border-slate-700 text-slate-400">
            <tr>
              <th className="py-2 pr-4">Concurrency</th>
              <th className="py-2 pr-4">Requests</th>
              <th className="py-2 pr-4">Errors</th>
              <th className="py-2 pr-4">Throughput</th>
              <th className="py-2">P95 latency</th>
            </tr>
          </thead>
          <tbody>
            {benchmarks.map((b) => (
              <tr key={b.concurrency} className="border-b border-slate-800">
                <td className="py-2 pr-4">{b.concurrency}</td>
                <td className="py-2 pr-4">{b.requests}</td>
                <td className="py-2 pr-4">{b.errors}</td>
                <td className="py-2 pr-4">{b.throughput.toFixed(2)} req/s</td>
                <td className="py-2">{b.p95.toFixed(2)} ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="panel rounded-lg p-4 text-sm text-slate-300">
          <h2 className="font-semibold text-white">Error-rate summary</h2>
          <p className="mt-2">
            0 failed requests across the final 300-request set (100 at each of
            concurrency 1, 5 and 10). That is a laboratory observation on a
            small sample, not an availability SLO.
          </p>
          <Badge className="mt-3" tone="emerald">
            0 / 300 errors
          </Badge>
        </div>
        <div className="panel rounded-lg p-4 text-sm text-slate-300">
          <h2 className="font-semibold text-white">How to read the numbers</h2>
          <p className="mt-2">
            Latency rises under concurrency (52 ms → 277 ms → 405 ms P95).
            Throughput is not linear: concurrency 5 recorded 33.00 req/s, below
            concurrency 1 (42.51) and 10 (47.70). No maximum user count is
            inferred from these three batches.
          </p>
        </div>
      </div>

      <div className="panel rounded-lg p-4 text-sm text-slate-300">
        <h2 className="font-semibold text-white">Performance limitations</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Single-node K3s on a memory-constrained VM</li>
          <li>100 requests per level; no soak test</li>
          <li>Client and server share the lab network</li>
          <li>P99 unpublished; not invented here</li>
        </ul>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="panel rounded-lg p-4">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}
