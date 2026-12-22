import { caseStudies } from "@/data/project";

const stages = [
  ["Problem", "problem"],
  ["Investigation", "investigation"],
  ["Root cause or probable cause", "cause"],
  ["Solution", "solution"],
  ["Verification", "verification"],
  ["Preventive improvements", "prevention"],
] as const;

export function CaseList() {
  return (
    <div className="space-y-8">
      {caseStudies.map((c, i) => (
        <article key={c.id} className="panel rounded-lg p-5">
          <p className="font-mono text-xs text-cyan-400">Case {i + 1}</p>
          <h2 className="mt-1 text-xl font-semibold">{c.title}</h2>
          <dl className="mt-4 space-y-4">
            {stages.map(([label, key]) => (
              <div key={key}>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-200">
                  {c[key]}
                </dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}
