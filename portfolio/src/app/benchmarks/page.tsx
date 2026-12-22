import type { Metadata } from "next";
import { ErrorBoundary } from "@/components/error-boundary";
import { BenchmarkCharts } from "@/components/benchmarks/benchmark-charts";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Benchmarks",
  description:
    "InfraTwin recorded HTTP load results at concurrency 1, 5 and 10, including throughput and P95 latency.",
};

export default function BenchmarksPage() {
  return (
    <>
      <PageHeader
        eyebrow="tests/performance/load_test.py"
        title="Performance benchmarks"
        description="Exact figures from docs/test-results.md. Latency climbs with concurrency; throughput is not linear. No extrapolated user capacity."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <ErrorBoundary fallbackTitle="Benchmark charts failed to load">
          <BenchmarkCharts />
        </ErrorBoundary>
      </div>
    </>
  );
}
