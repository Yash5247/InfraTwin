import type { Metadata } from "next";
import { PipelineView } from "@/components/cicd/pipeline-view";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "CI/CD",
  description:
    "InfraTwin Jenkins pipeline: named stages, deploy subprocesses, build #18 and verified rollback behaviour.",
};

export default function CicdPage() {
  return (
    <>
      <PageHeader
        eyebrow="Jenkinsfile + deploy scripts"
        title="CI/CD visualisation"
        description="Security scanning, tests and a gated container deploy. Build #18 is the documented successful run. Later commits are not assumed green."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <PipelineView />
      </div>
    </>
  );
}
