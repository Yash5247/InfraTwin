import type { Metadata } from "next";
import { CaseList } from "@/components/cases/case-list";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "InfraTwin troubleshooting notes: API pressure, image vulnerabilities, non-root imports, rollback, metrics discovery and monotonic timers.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Problem → fix → proof"
        title="Engineering case studies"
        description="These write-ups exist because the lab broke in ordinary ways. They are more useful to a hiring panel than an uninterrupted green dashboard."
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <CaseList />
      </div>
    </>
  );
}
