import Link from "next/link";
import { GithubIcon } from "@/components/icons/github";
import { HeroArchitecture } from "@/components/hero/hero-architecture";
import { LabDisclaimer } from "@/components/layout/disclaimer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  author,
  metrics,
  site,
  techStack,
  limitations,
} from "@/data/project";

export default function OverviewPage() {
  return (
    <div>
      <section className="border-b border-slate-800 bg-[#0a101c]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              {site.tagline}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              InfraTwin
            </h1>
            <p className="mt-3 text-xl text-slate-200">{site.heading}</p>
            <p className="mt-4 max-w-xl text-slate-300">{site.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/architecture">Explore Infrastructure</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/incident-lab">Launch Incident Simulator</Link>
              </Button>
              <Button asChild variant="outline">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View InfraTwin on GitHub (opens in a new tab)"
                >
                  <GithubIcon className="h-4 w-4" />
                  View GitHub
                </a>
              </Button>
            </div>
            <div className="mt-6">
              <LabDisclaimer />
            </div>
          </div>
          <HeroArchitecture />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold">Observed laboratory measurements</h2>
            <p className="mt-2 text-sm text-slate-400">
              Compact results from the three-VM lab. These are not production
              capacity or availability guarantees.
            </p>
          </div>
          <Badge tone="amber">Recorded evidence</Badge>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((m) => (
            <div key={m.label} className="panel rounded-lg p-4">
              <p className="text-2xl font-semibold text-white">{m.value}</p>
              <p className="mt-1 text-sm text-slate-200">{m.label}</p>
              <p className="mt-1 text-xs text-slate-500">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-800 bg-[#0a101c]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">What a recruiter should see</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <Link className="text-cyan-300 hover:underline" href="/architecture">
                  Architecture
                </Link>{" "}
                — three host roles, CI, Kubernetes, metrics, logs and backups.
              </li>
              <li>
                <Link className="text-cyan-300 hover:underline" href="/cicd">
                  CI/CD
                </Link>{" "}
                — Jenkinsfile stages versus deploy subprocesses, build #18.
              </li>
              <li>
                <Link className="text-cyan-300 hover:underline" href="/incident-lab">
                  Incident Lab
                </Link>{" "}
                — four recorded recovery drills, including 23 s pod replacement.
              </li>
              <li>
                <Link className="text-cyan-300 hover:underline" href="/case-studies">
                  Case studies
                </Link>{" "}
                — TLS pressure, image CVEs, non-root imports, rollback, scrape
                path, monotonic timers.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Technology</h2>
            <table className="mt-4 w-full text-left text-sm">
              <tbody>
                {techStack.map((row) => (
                  <tr key={row.area} className="border-b border-slate-800">
                    <th className="py-2 pr-4 font-medium text-slate-400">
                      {row.area}
                    </th>
                    <td className="py-2 text-slate-200">{row.tools}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold">Limitations, stated plainly</h2>
        <ul className="mt-4 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
          {limitations.map((item) => (
            <li key={item} className="border-l border-slate-700 pl-3">
              {item}
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/documentation">Full documentation and maturity notes</Link>
        </Button>
      </section>

      <section
        id="author"
        className="border-t border-slate-800 bg-[#0a101c]"
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold">{author.name}</h2>
          <p className="mt-2 text-slate-300">{author.positioning}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <a href={site.githubUser} className="text-cyan-300">
              GitHub
            </a>
            <a href={site.linkedin} className="text-cyan-300">
              LinkedIn
            </a>
            <a href={site.github} className="text-cyan-300">
              InfraTwin repository
            </a>
          </div>
          <p className="mt-6 text-xs uppercase tracking-wide text-slate-500">
            Other projects (secondary)
          </p>
          <ul className="mt-2 space-y-1 text-sm text-slate-400">
            {author.projects
              .filter((p) => p.name !== "InfraTwin")
              .map((p) => (
                <li key={p.name}>
                  <a href={p.href} className="text-slate-200 hover:underline">
                    {p.name}
                  </a>
                  <span> — {p.note}</span>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
