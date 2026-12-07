"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Site } from "@/content/site";

type Sims = Site["sims"];

const runClass =
  "inline-flex min-h-10 items-center border-[1.5px] border-ink bg-bg px-4 font-mono text-xs text-ink transition-colors duration-300 ease-fluid hover:bg-ink hover:text-bg disabled:opacity-50";

function Frame({ s, title, children }: { s: Sims; title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border border-dashed border-ink/50 bg-surface-2/60 p-4">
      <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-stamp">
        {s.label} · <span className="text-ink">{title}</span>
      </p>
      {children}
      <p className="m-0 font-mono text-[10px] text-muted">{s.note}</p>
    </div>
  );
}

/* ---------- Ticketeira: 10 purchases race for 5 seats ---------- */

const BUYERS = 10;
const CAPACITY = 5;
type Buy = "idle" | "wait" | "ok" | "no";

export function TicketSim({ s }: { s: Sims }) {
  const t = s.tickets;
  const reduce = useReducedMotion();
  const [lock, setLock] = useState(true);
  const [buys, setBuys] = useState<Buy[]>(() => Array(BUYERS).fill("idle"));
  const [sold, setSold] = useState(0);
  const [result, setResult] = useState<null | boolean>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function run() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const at = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, reduce ? 0 : ms));
    const finish = (i: number, ok: boolean) => {
      setBuys((b) => b.map((x, j) => (j === i ? (ok ? "ok" : "no") : x)));
      if (ok) setSold((n) => n + 1);
    };
    setBuys(Array(BUYERS).fill("wait"));
    setSold(0);
    setResult(null);
    const withLock = lock;
    if (withLock) {
      // FOR UPDATE serialises them: each reads the count only after the previous commit.
      for (let i = 0; i < BUYERS; i++) at(300 + i * 180, () => finish(i, i < CAPACITY));
      at(300 + BUYERS * 180, () => setResult(true));
    } else {
      // All read "5 left" before anyone commits, so every one of them sells.
      for (let i = 0; i < BUYERS; i++) at(300 + Math.random() * 700, () => finish(i, true));
      at(1100, () => setResult(false));
    }
  }

  const running = buys.includes("wait");
  const seats = Math.max(CAPACITY, sold);
  return (
    <Frame s={s} title={t.title}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={run} disabled={running} className={runClass}>
          {t.run}
        </button>
        <label className="flex cursor-pointer items-center gap-2 font-mono text-[11px] text-text">
          <input
            type="checkbox"
            checked={lock}
            disabled={running}
            onChange={(e) => setLock(e.target.checked)}
            className="size-4 accent-[var(--color-ink)]"
          />
          {t.lock}
        </label>
      </div>

      <ol className="m-0 grid list-none grid-cols-5 gap-1.5 p-0 sm:grid-cols-10" aria-hidden>
        {buys.map((b, i) => (
          <li
            key={i}
            className={`flex h-8 items-center justify-center border font-mono text-[10px] transition-colors duration-200 ${
              b === "ok"
                ? "border-ink bg-ink text-bg"
                : b === "no"
                  ? "border-stamp text-stamp"
                  : b === "wait"
                    ? "animate-pulse border-dashed border-ink/50 text-muted"
                    : "border-line text-muted"
            }`}
          >
            {b === "ok" ? "201" : b === "no" ? "409" : `#${String(i + 1).padStart(2, "0")}`}
          </li>
        ))}
      </ol>

      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
          {t.sold} {sold} / {CAPACITY}
        </span>
        <span className="flex gap-1" aria-hidden>
          {Array.from({ length: seats }, (_, i) => (
            <span
              key={i}
              className={`size-3.5 border ${
                i >= CAPACITY ? "border-stamp bg-stamp" : i < sold ? "border-ink bg-ink" : "border-ink bg-bg"
              }`}
            />
          ))}
        </span>
      </div>

      <p aria-live="polite" className={`m-0 min-h-10 text-sm leading-snug ${result === false ? "text-stamp" : "text-text"}`}>
        {result === null ? "" : result ? t.locked : t.unlocked}
      </p>
    </Frame>
  );
}

/* ---------- C server: 8 workers, 128-slot queue, a 200-connection burst ---------- */

const WORKERS = 8;
const QUEUE = 128;
const TOTAL = 200;
const PER_TICK = 10; // arrivals per tick: the burst lasts TOTAL / PER_TICK ticks
const SERVICE = 6; // ticks a worker spends on one request
const TICK_MS = 45;

type Q = { workers: number[]; queue: number; sent: number; served: number; refused: number };
const empty = (): Q => ({ workers: Array(WORKERS).fill(0), queue: 0, sent: 0, served: 0, refused: 0 });

// One tick of the server: workers progress, new connections are accepted into the queue
// (or refused with 503 when it's full), then idle workers dequeue.
export function step(q: Q): Q {
  const served = q.served + q.workers.filter((w) => w === 1).length;
  const workers = q.workers.map((w) => Math.max(0, w - 1));
  const n = Math.min(PER_TICK, TOTAL - q.sent);
  const fit = Math.min(n, QUEUE - q.queue);
  let queue = q.queue + fit;
  for (let i = 0; i < WORKERS && queue > 0; i++) {
    if (workers[i] === 0) {
      workers[i] = SERVICE;
      queue--;
    }
  }
  return { workers, queue, sent: q.sent + n, served, refused: q.refused + n - fit };
}
const finished = (q: Q) => q.sent === TOTAL && q.queue === 0 && q.workers.every((w) => w === 0);

export function QueueSim({ s }: { s: Sims }) {
  const t = s.queue;
  const reduce = useReducedMotion();
  const [q, setQ] = useState(empty);
  const [running, setRunning] = useState(false);

  // Derived, so the interval stops itself once the queue drains.
  const active = running && !finished(q);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setQ((prev) => step(prev)), TICK_MS);
    return () => clearInterval(id);
  }, [active]);

  function run() {
    if (reduce) {
      let x = empty();
      while (!finished(x)) x = step(x);
      setQ(x);
      return;
    }
    setQ(empty());
    setRunning(true);
  }

  const done = !active && q.sent === TOTAL;
  return (
    <Frame s={s} title={t.title}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={run} disabled={active} className={runClass}>
          {t.run}
        </button>
        <span className="font-mono text-[11px] text-muted">
          {t.served} <span className="text-ink">{q.served}</span> · <span className="text-stamp">{t.refused} {q.refused}</span>
        </span>
      </div>

      <div className="flex flex-col gap-1.5" aria-hidden>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{t.workers}</span>
        <div className="grid grid-cols-8 gap-1">
          {q.workers.map((w, i) => (
            <span key={i} className={`h-3 border border-ink ${w > 0 ? "bg-ink" : "bg-bg"}`} />
          ))}
        </div>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
          {t.queue} {q.queue} / {QUEUE}
        </span>
        <div className="grid grid-cols-16 gap-px">
          {Array.from({ length: QUEUE }, (_, i) => (
            <span
              key={i}
              className={`aspect-square ${i < q.queue ? (q.queue === QUEUE ? "bg-stamp" : "bg-ink") : "bg-line"}`}
            />
          ))}
        </div>
      </div>

      <p aria-live="polite" className="m-0 min-h-10 text-sm leading-snug text-text">
        {done ? t.result.replace("{served}", String(q.served)).replace("{refused}", String(q.refused)) : ""}
      </p>
    </Frame>
  );
}
