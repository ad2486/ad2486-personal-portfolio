"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Site } from "@/content/site";

type NodeId = keyof Site["homelab"]["nodes"];
type Box = { x: number; y: number; w: number; h: number };

// Drawing coordinates (viewBox units). Nodes are HTML buttons placed in % of the same box,
// so lines (SVG) and blocks (HTML) scale together.
const W = 560, H = 440;
const BOX: Record<NodeId, Box> = {
  host: { x: 170, y: 16, w: 220, h: 64 },
  template: { x: 180, y: 120, w: 200, h: 56 },
  no1: { x: 0, y: 256, w: 152, h: 60 },
  no2: { x: 204, y: 256, w: 152, h: 60 },
  no3: { x: 408, y: 256, w: 152, h: 60 },
  containers: { x: 0, y: 364, w: 248, h: 60 },
};
const ORDER: NodeId[] = ["host", "template", "no1", "no2", "no3", "containers"];

// Each line belongs to the block it leads into, so the active block lights its own feed.
const LINES: { to: NodeId; d: string; dashed?: boolean }[] = [
  { to: "template", d: "M280 80 V120" },
  { to: "no1", d: "M280 176 V216 H76 V256" },
  { to: "no2", d: "M280 176 V256" },
  { to: "no3", d: "M280 176 V216 H484 V256" },
  { to: "containers", d: "M76 316 V364", dashed: true },
];
// The packet's trips: host down to each node in turn, then into the containers.
const ROUTES = ["M280 80 V216 H76 V256", "M280 80 V256", "M280 80 V216 H484 V256", "M280 80 V216 H76 V364"];
const TRIP_S = 2.2;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function HomelabDiagram({ homelab }: { homelab: Site["homelab"] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<NodeId | null>(null);
  const node = active ? homelab.nodes[active] : null;

  return (
    <figure className="sheet relative m-0 flex flex-col gap-4 p-4 md:p-6" data-cota>
      <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink">
        <span>{homelab.figure}</span>
        <span>{homelab.view}</span>
      </figcaption>

      <div className="@container relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          {LINES.map((l, i) => (
            <motion.path
              key={l.d}
              d={l.d}
              fill="none"
              stroke={active === l.to ? "var(--color-stamp)" : l.dashed ? "var(--color-stamp)" : "var(--color-ink)"}
              strokeWidth={active === l.to ? 2.5 : 1.5}
              strokeDasharray={l.dashed ? "4 4" : undefined}
              vectorEffect="non-scaling-stroke"
              initial={reduce || l.dashed ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.18, ease: [0.32, 0.72, 0, 1] }}
            />
          ))}
          {!reduce &&
            ROUTES.map((d, i) => (
              <rect key={d} x={-4} y={-4} width={8} height={8} fill="var(--color-stamp)" opacity={0}>
                <animateMotion path={d} dur={`${TRIP_S}s`} begin={`${2 + i * TRIP_S}s;hlp${i}.end+${(ROUTES.length - 1) * TRIP_S}s`} id={`hlp${i}`} fill="remove" />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.85;1"
                  dur={`${TRIP_S}s`}
                  begin={`hlp${i}.begin`}
                />
              </rect>
            ))}
        </svg>

        {ORDER.map((id) => {
          const b = BOX[id];
          const n = homelab.nodes[id];
          const on = active === id;
          const strong = id === "host";
          const dashed = id === "containers";
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(id)}
              onFocus={() => setActive(id)}
              onClick={() => setActive(id)}
              className={`absolute flex flex-col items-center justify-center px-1 text-center leading-tight transition-colors duration-300 ease-fluid ${
                on
                  ? "border-2 border-stamp bg-stamp text-bg"
                  : strong
                    ? "border-2 border-ink bg-ink text-bg hover:bg-[#132a7a]"
                    : dashed
                      ? "border-[1.5px] border-dashed border-stamp bg-bg text-stamp"
                      : "border-[1.5px] border-ink bg-bg text-text hover:bg-surface-2"
              }`}
              style={{ left: pct(b.x, W), top: pct(b.y, H), width: pct(b.w, W), height: pct(b.h, H) }}
            >
              <span className={strong ? "font-serif text-[clamp(13px,3.6cqw,20px)] italic" : "font-mono text-[clamp(11px,2.6cqw,15px)] font-medium"}>
                {n.title}
                {id === "template" && <span className={on ? "" : "text-stamp"}> ①</span>}
              </span>
              {/* Long subtitles don't fit narrow drawings; the block's sheet still shows everything on tap. */}
              <span className={`font-mono text-[clamp(9px,2.1cqw,12px)] opacity-80 ${n.sub.length > 10 && !strong ? "@max-md:hidden" : ""}`}>
                {n.sub}
              </span>
            </button>
          );
        })}

        <p
          className="absolute m-0 font-serif text-[clamp(12px,3cqw,17px)] italic leading-snug text-ink"
          style={{ left: pct(272, W), top: pct(360, H), width: pct(288, W) }}
        >
          <span className="not-italic text-stamp">① </span>
          {homelab.note}
        </p>
      </div>

      {/* The block's sheet: what it is and one real command. Polite live region for keyboard and taps. */}
      <div aria-live="polite" className="min-h-[5.5rem] border-t border-line pt-3">
        {node ? (
          <div className="flex flex-col gap-1.5">
            <p className="m-0 text-sm leading-relaxed text-text">
              <span className="font-medium">{node.title}</span>
              <span className="text-muted"> · {node.spec}</span>
            </p>
            <code className="w-fit bg-text px-2 py-1 font-mono text-xs text-bg">
              <span className="text-[#9db0ff]">$</span> {node.cmd}
            </code>
          </div>
        ) : (
          <p className="m-0 font-mono text-xs text-muted">{homelab.hint}</p>
        )}
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -right-3 -top-4 rotate-[-7deg] border-2 border-stamp bg-bg/90 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-stamp md:-right-6 md:-top-6"
      >
        {homelab.stamp}
      </div>
    </figure>
  );
}
