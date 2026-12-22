"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/github";
import { nav, site } from "@/data/project";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = pathname === "/" ? [
    { href: "/#how-it-works", label: "How it works" },
    { href: "/#failure", label: "Recovery demo" },
    { href: "/#results", label: "Results" },
    { href: "/#explore", label: "Technical details" },
  ] : nav;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/90 bg-[#0b211f]/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="shrink-0 font-semibold tracking-tight">
          InfraTwin
          <span className="ml-2 hidden text-xs font-normal text-slate-400 sm:inline">
            Engineering case study
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Primary"
        >
          {items.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded px-2.5 py-1.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white",
                  active && "bg-slate-800 text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="InfraTwin GitHub repository (opens in a new tab)"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-slate-800 px-4 py-3 xl:hidden"
          aria-label="Mobile"
        >
          <ul className="grid gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded px-2 py-2 text-sm text-slate-200 hover:bg-slate-800"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
