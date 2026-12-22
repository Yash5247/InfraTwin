"use client";

import { motion, useReducedMotion } from "framer-motion";

const layers = [
  {
    id: "control",
    title: "CONTROL-01",
    items: ["Jenkins", "Ansible", "Prometheus", "Grafana", "Loki"],
  },
  {
    id: "app",
    title: "APP-01",
    items: ["K3s", "FastAPI", "Nginx", "HPA"],
  },
  {
    id: "db",
    title: "DB-01",
    items: ["PostgreSQL", "pg_dump", "SHA-256"],
  },
];

export function HeroArchitecture() {
  const reduce = useReducedMotion();

  return (
    <div className="panel relative overflow-hidden rounded-lg p-4 sm:p-6">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <p className="relative mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
        Conceptual architecture · not a live topology
      </p>
      <div className="relative grid gap-3 md:grid-cols-3">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduce ? 0 : i * 0.08 }}
            className="rounded-md border border-slate-700 bg-[#0a101c] p-4"
          >
            <p className="font-mono text-xs text-cyan-300">{layer.title}</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {layer.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 border-t border-slate-800 pt-2 first:border-t-0 first:pt-0"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      <div className="relative mt-4 hidden h-1 overflow-hidden rounded bg-slate-800 md:block">
        <motion.div
          className="h-full w-1/3 bg-cyan-500/80"
          animate={reduce ? undefined : { x: ["-10%", "220%"] }}
          transition={
            reduce
              ? undefined
              : { repeat: Infinity, duration: 3.2, ease: "linear" }
          }
        />
      </div>
      <p className="relative mt-3 text-xs text-slate-500">
        GitHub → Jenkins → image build / security gate → K3s → PostgreSQL ·
        metrics and journals return to CONTROL-01
      </p>
    </div>
  );
}
