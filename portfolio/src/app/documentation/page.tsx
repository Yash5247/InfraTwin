import type { Metadata } from "next";
import {
  awsRoadmap,
  documentationLinks,
  limitations,
  missingDocs,
  nextImprovements,
  site,
} from "@/data/project";
import { EvidenceGallery } from "@/components/evidence/gallery";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "InfraTwin repository documentation, evidence gallery, AWS roadmap and engineering maturity limits.",
};

export default function DocumentationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Source of truth: GitHub"
        title="Documentation and evidence"
        description="Links point at files that exist in Yash5247/InfraTwin. Empty placeholder markdown is listed, not advertised as runbooks."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-8">
        <section>
          <h2 className="text-xl font-semibold">Repository documentation</h2>
          <ul className="mt-4 divide-y divide-slate-800 rounded-lg border border-slate-800">
            {documentationLinks.map((d) => (
              <li
                key={d.path}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm"
              >
                <span>
                  <span className="text-slate-100">{d.title}</span>
                  <span className="mt-0.5 block font-mono text-xs text-slate-500">
                    {d.path}
                  </span>
                </span>
                <a
                  className="text-cyan-300 hover:underline"
                  href={d.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open on GitHub
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-1 text-xs text-slate-500">
            {missingDocs.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Evidence gallery</h2>
          <div className="mt-4">
            <EvidenceGallery />
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold">AWS extension</h2>
            <Badge tone="amber">Planned / pending</Badge>
          </div>
          <p className="mt-2 text-sm text-slate-400">
            terraform/local-lab uses the Terraform local provider to write an
            inventory file. No AWS resources are claimed as running. This website
            does not provision cloud infrastructure.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {awsRoadmap.map((item) => (
              <li key={item.name} className="panel rounded-md p-4">
                <p className="font-medium">{item.name}</p>
                <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Engineering maturity</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Limits of the lab
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {limitations.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Next improvements
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {nextImprovements.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="panel rounded-lg p-4 text-sm text-slate-300">
          <h2 className="font-semibold text-white">Incident response</h2>
          <p className="mt-2">
            There is no filled runbook in <code>docs/incident-runbook.md</code>.
            The executable response paths are{" "}
            <code>kubernetes/rollout.sh</code> (health + rollback),{" "}
            <code>monitoring/incident_receiver.py</code> (alert webhooks), and
            the backup restore procedure documented in{" "}
            <code>docs/test-results.md</code>. Replay those on the Incident Lab
            page.
          </p>
          <p className="mt-3">
            Source:{" "}
            <a className="text-cyan-300" href={site.github}>
              {site.github}
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
