import type { Metadata } from "next";
import { ErrorBoundary } from "@/components/error-boundary";
import { ObservabilityDashboard } from "@/components/observability/dashboard";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Observability",
  description:
    "Prometheus, Grafana, Loki, Alloy and Alertmanager as implemented in InfraTwin, with measured results separated from simulated charts.",
};

export default function ObservabilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Metrics, logs, alerts"
        title="Observability dashboard"
        description="How CONTROL-01 watches APP-01 and DB-01. This page does not scrape the laboratory. Measured figures are labelled separately from simulated traces."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <ErrorBoundary fallbackTitle="Observability charts failed to load">
          <ObservabilityDashboard />
        </ErrorBoundary>
      </div>
    </>
  );
}
