"use client";

import { useEffect, useRef } from "react";

// Drafting-table cursor: faint guide lines follow the pointer, the page coordinates sit in a
// corner, and any block marked data-cota gets a dimension line with its width above it.
// Mouse only (hover + fine pointer), off under reduced motion. Writes styles directly: no re-renders.
export function DraftingCursor() {
  const vRef = useRef<HTMLDivElement>(null);
  const hRef = useRef<HTMLDivElement>(null);
  const readRef = useRef<HTMLDivElement>(null);
  const cotaRef = useRef<HTMLDivElement>(null);
  const cotaLabelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const v = vRef.current!, h = hRef.current!, read = readRef.current!, cota = cotaRef.current!, label = cotaLabelRef.current!;
    const all = [v, h, read];
    let x = 0, y = 0, frame = 0, target: Element | null = null, on = false;

    const show = (visible: boolean) => {
      for (const el of all) el.style.opacity = visible ? "1" : "0";
      if (!visible) cota.style.opacity = "0";
    };
    const render = () => {
      frame = 0;
      v.style.transform = `translateX(${x}px)`;
      h.style.transform = `translateY(${y}px)`;
      const pad = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, "0");
      read.textContent = `x ${pad(x + window.scrollX)} · y ${pad(y + window.scrollY)}`;
      if (target) {
        const r = target.getBoundingClientRect();
        cota.style.opacity = "1";
        cota.style.transform = `translate(${r.left}px, ${r.top - 18}px)`;
        cota.style.width = `${r.width}px`;
        label.textContent = `${Math.round(r.width)} px`;
      } else cota.style.opacity = "0";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      target = (e.target as Element | null)?.closest?.("[data-cota]") ?? null;
      show(true);
      schedule();
    };
    const onLeave = () => show(false);

    const attach = () => {
      if (mq.matches && !on) {
        on = true;
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("scroll", schedule, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
      } else if (!mq.matches && on) {
        on = false;
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("scroll", schedule);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        show(false);
      }
    };
    attach();
    mq.addEventListener("change", attach);
    return () => {
      mq.removeEventListener("change", attach);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const fade = "opacity-0 transition-opacity duration-300";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <div ref={vRef} className={`absolute inset-y-0 left-0 w-px bg-ink/15 ${fade}`} />
      <div ref={hRef} className={`absolute inset-x-0 top-0 h-px bg-ink/15 ${fade}`} />
      <div ref={cotaRef} className={`absolute left-0 top-0 flex h-3 items-center ${fade}`}>
        <span className="h-3 w-px bg-stamp" />
        <span className="h-px flex-1 bg-stamp" />
        <span ref={cotaLabelRef} className="bg-bg px-1.5 font-mono text-[10px] leading-none text-stamp" />
        <span className="h-px flex-1 bg-stamp" />
        <span className="h-3 w-px bg-stamp" />
      </div>
      <div
        ref={readRef}
        className={`absolute bottom-4 right-4 border border-ink bg-bg px-2 py-1 font-mono text-[11px] tabular-nums text-ink ${fade}`}
      />
    </div>
  );
}
