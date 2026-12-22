import type { Metadata } from "next";
import { ErrorBoundary } from "@/components/error-boundary";
import { ArchitectureDiagram } from "@/components/architecture/flow-loader";
import { LabDisclaimer } from "@/components/layout/disclaimer";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "Interactive InfraTwin architecture: CONTROL-01, APP-01, DB-01 and GitHub, with component responsibilities and connections.",
};

export default function ArchitecturePage() {
  return (
    <>
      <PageHeader
        eyebrow="Interactive topology"
        title="Infrastructure architecture"
        description="Three virtual servers and a GitHub source of truth. Click a node for responsibilities. Private addresses, SSH keys and credentials are not shown."
        actions={<LabDisclaimer compact />}
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <ErrorBoundary fallbackTitle="Architecture diagram failed to load">
          <ArchitectureDiagram />
        </ErrorBoundary>
      </div>
    </>
  );
}
