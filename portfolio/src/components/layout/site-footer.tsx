import Link from "next/link";
import { author, site } from "@/data/project";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-[#070b14]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {author.name} · InfraTwin engineering case study. Recorded laboratory
          evidence, not a live control plane.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <Link href="/documentation">Documentation</Link>
        </div>
      </div>
    </footer>
  );
}
