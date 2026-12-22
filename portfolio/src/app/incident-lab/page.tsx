import type { Metadata } from "next";
import { ErrorBoundary } from "@/components/error-boundary";
import { IncidentLab } from "@/components/incident/incident-lab";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Incident Lab",
  description:
    "Replay four InfraTwin recovery drills: pod failure, failed deploy, ApplicationMetricsDown, and PostgreSQL restore.",
};

export default function IncidentLabPage() {
  return (
    <>
      <PageHeader
        eyebrow="Recorded drills"
        title="Incident laboratory"
        description="Four scenarios reconstructed from repository scripts and docs/test-results.md. Buttons animate a replay. They never SSH, kubectl, or drop databases."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <ErrorBoundary fallbackTitle="Incident simulator failed to load">
          <IncidentLab />
        </ErrorBoundary>
      </div>
    </>
  );
}
