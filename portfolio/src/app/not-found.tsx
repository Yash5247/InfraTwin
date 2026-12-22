import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-wide text-slate-500">
        404
      </p>
      <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-slate-400">
        That path is not part of the InfraTwin case study.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Return to overview</Link>
      </Button>
    </div>
  );
}
