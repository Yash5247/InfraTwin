"use client";

import { useCallback, useMemo, useState } from "react";
import {
  Background,
  Controls,
  Handle,
  Position,
  MarkerType,
  MiniMap,
  ReactFlow,
  type Node,
  type Edge,
  type NodeMouseHandler,
  type NodeProps,
} from "@xyflow/react";
import {
  architectureEdges,
  architectureNodes,
  hosts,
  type ArchitectureNode,
} from "@/data/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const hostColor: Record<string, string> = {
  "control-01": "#22d3ee",
  "app-01": "#34d399",
  "db-01": "#fbbf24",
  external: "#94a3b8",
};

function ServiceNode({ data }: NodeProps<Node<ArchitectureNode>>) {
  return (
    <div
      className="relative w-[168px] rounded border bg-[#10192b] px-2.5 py-2 shadow-sm"
      style={{ borderColor: hostColor[data.host] }}
    >
      <Handle type="target" position={Position.Left} isConnectable={false} />
      <Handle type="source" position={Position.Right} isConnectable={false} />
      <p className="text-[11px] font-semibold text-slate-100">{data.label}</p>
      <p className="text-[10px] text-slate-400">{data.subtitle}</p>
    </div>
  );
}

const nodeTypes = { service: ServiceNode };

const positions: Record<string, { x: number; y: number }> = {
  github: { x: 430, y: 8 },
  jenkins: { x: 40, y: 90 },
  ansible: { x: 40, y: 170 },
  terraform: { x: 40, y: 250 },
  prometheus: { x: 40, y: 330 },
  grafana: { x: 40, y: 410 },
  loki: { x: 40, y: 490 },
  alertmanager: { x: 40, y: 570 },
  receiver: { x: 40, y: 650 },
  docker: { x: 430, y: 90 },
  k3s: { x: 430, y: 170 },
  fastapi: { x: 430, y: 250 },
  nginx: { x: 430, y: 330 },
  service: { x: 430, y: 410 },
  hpa: { x: 430, y: 490 },
  discovery: { x: 430, y: 570 },
  "alloy-app": { x: 430, y: 650 },
  postgres: { x: 820, y: 90 },
  backups: { x: 820, y: 170 },
  timers: { x: 820, y: 250 },
  checksums: { x: 820, y: 330 },
  "alloy-db": { x: 820, y: 410 },
};

export function InfrastructureFlow() {
  const [selected, setSelected] = useState<ArchitectureNode | null>(
    architectureNodes[0] ?? null,
  );
  const [selectedEdge, setSelectedEdge] = useState<string | null>(null);

  const nodes: Node[] = useMemo(
    () =>
      architectureNodes.map((n) => ({
        id: n.id,
        type: "service",
        position: positions[n.id] ?? { x: 0, y: 0 },
        data: n,
        selected: selected?.id === n.id,
      })),
    [selected],
  );

  const edges: Edge[] = useMemo(
    () =>
      architectureEdges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        label: e.label,
        animated: e.animated ?? false,
        style: {
          stroke: selectedEdge === e.id ? "#67e8f9" : "#334155",
          strokeWidth: selectedEdge === e.id ? 2 : 1,
        },
        markerEnd: { type: MarkerType.ArrowClosed, color: selectedEdge === e.id ? "#67e8f9" : "#64748b" },
        labelStyle: { fill: "#cbd5e1", fontSize: 10 },
        labelBgStyle: { fill: "#0a101c" },
      })),
    [selectedEdge],
  );

  const onNodeClick: NodeMouseHandler = useCallback((_e, node) => {
    const found = architectureNodes.find((n) => n.id === node.id) ?? null;
    setSelected(found);
    setSelectedEdge(null);
  }, []);

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="hidden h-[720px] overflow-hidden rounded-lg border border-slate-700 lg:block">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          onEdgeClick={(_e, edge) => {
            setSelectedEdge(edge.id);
            setSelected(null);
          }}
          fitView
          nodesDraggable={false}
          nodesConnectable={false}
          minZoom={0.45}
          maxZoom={1.4}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#1e293b" gap={22} />
          <Controls showInteractive={false} />
          <MiniMap
            pannable
            zoomable
            maskColor="rgba(7,11,20,0.7)"
            nodeColor={(n) => {
              const host = (n.data as ArchitectureNode | undefined)?.host;
              return hostColor[host ?? "external"] ?? "#64748b";
            }}
          />
        </ReactFlow>
      </div>

      <MobileArchitecture
        selected={selected}
        onSelect={(n) => {
          setSelected(n);
          setSelectedEdge(null);
        }}
      />

      <aside className="panel rounded-lg p-4">
        {selected ? (
          <>
            <Badge tone="cyan">{hosts[selected.host].name}</Badge>
            <h2 className="mt-3 text-lg font-semibold">{selected.label}</h2>
            <p className="text-sm text-slate-400">{selected.subtitle}</p>
            <p className="mt-3 text-sm text-slate-200">{selected.description}</p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-slate-500">
              Responsibilities
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-300">
              {selected.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </>
        ) : selectedEdge ? (
          <EdgeDetail id={selectedEdge} />
        ) : (
          <p className="text-sm text-slate-400">
            Select a component to inspect its role. Private addresses and
            credentials are omitted.
          </p>
        )}
        <Button
          className="mt-6 w-full"
          variant="outline"
          onClick={() => {
            setSelected(architectureNodes[0] ?? null);
            setSelectedEdge(null);
          }}
        >
          Reset selection
        </Button>
      </aside>
    </div>
  );
}

function EdgeDetail({ id }: { id: string }) {
  const edge = architectureEdges.find((e) => e.id === id);
  if (!edge) return null;
  const source = architectureNodes.find((n) => n.id === edge.source);
  const target = architectureNodes.find((n) => n.id === edge.target);
  return (
    <>
      <Badge tone="slate">Connection</Badge>
      <h2 className="mt-3 text-lg font-semibold">
        {source?.label} → {target?.label}
      </h2>
      <p className="text-sm text-slate-400">{edge.label}</p>
      <p className="mt-3 text-sm text-slate-200">{edge.explanation}</p>
    </>
  );
}

function MobileArchitecture({
  selected,
  onSelect,
}: {
  selected: ArchitectureNode | null;
  onSelect: (n: ArchitectureNode) => void;
}) {
  const groups = ["external", "control-01", "app-01", "db-01"] as const;
  return (
    <div className="lg:hidden">
      <p className="mb-2 text-xs text-slate-400">
        Simplified architecture view for smaller screens.
      </p>
      <div className="grid gap-3">
        {groups.map((host) => (
          <div key={host} className="rounded-md border border-slate-700 p-3">
            <p className="font-mono text-xs text-cyan-300">
              {hosts[host].name}
            </p>
            <p className="mt-1 text-xs text-slate-400">{hosts[host].summary}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {architectureNodes
                .filter((n) => n.host === host)
                .map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => onSelect(n)}
                    className={cn(
                      "rounded border border-slate-600 px-2 py-1 text-xs text-slate-200",
                      selected?.id === n.id && "border-cyan-400 bg-cyan-950/40",
                    )}
                  >
                    {n.label}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
