"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string; lensLabel: string };

const INK = "#1f3fae";
const LENS_R = 72; // lens radius, CSS px
const ZOOM = 2;
// Cross-hatching: each family is a set of parallel lines at one angle, drawn only where the
// photo is darker than its threshold. Darker areas pick up more families, like a pen drawing.
const FAMILIES = [
  { angle: Math.PI / 4, t: 0.22 },
  { angle: -Math.PI / 4, t: 0.45 },
  { angle: 0, t: 0.66 },
  { angle: Math.PI / 2, t: 0.85 },
];
const SPACING = 4.8;
const STEP = 1.5;

// Darkness 0..1 per CSS pixel, histogram-equalised: each tone gets an equal share of the
// hatching levels, so a mostly dark photo still shows shading on the face.
function darknessMap(img: HTMLImageElement, size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);
  const n = size * size;
  const lum = new Uint8Array(n);
  const hist = new Uint32Array(256);
  for (let i = 0; i < n; i++) {
    lum[i] = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) | 0;
    hist[lum[i]]++;
  }
  const cdf = new Float32Array(256);
  for (let v = 0, acc = 0; v < 256; v++) cdf[v] = (acc += hist[v]) / n;
  const d = new Float32Array(n);
  for (let i = 0; i < n; i++) d[i] = 1 - cdf[lum[i]];
  return d;
}

function drawHatch(ctx: CanvasRenderingContext2D, dark: Float32Array, size: number) {
  ctx.strokeStyle = INK;
  ctx.lineCap = "round";
  ctx.lineWidth = 0.9;
  const diag = size * Math.SQRT2;
  const at = (x: number, y: number) => dark[(y | 0) * size + (x | 0)];
  for (const { angle, t } of FAMILIES) {
    const dx = Math.cos(angle), dy = Math.sin(angle); // along the line
    const nx = -dy, ny = dx; // across lines
    ctx.beginPath();
    for (let o = -diag / 2; o <= diag / 2; o += SPACING) {
      const cx = size / 2 + nx * o, cy = size / 2 + ny * o;
      let drawing = false;
      for (let s = -diag / 2; s <= diag / 2; s += STEP) {
        const x = cx + dx * s, y = cy + dy * s;
        const inside = x >= 0 && y >= 0 && x < size && y < size;
        if (inside && at(x, y) > t) {
          if (drawing) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          drawing = true;
        } else drawing = false;
      }
    }
    ctx.stroke();
  }
}

// "Detalhe A": the photo redrawn as cobalt cross-hatching; a 2:1 lens follows the pointer
// (or a tap) and shows the real photo underneath. The <img> stays as the no-JS fallback.
export function HatchPortrait({ src, alt, lensLabel }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current!, canvas = canvasRef.current!, tag = tagRef.current!;
    const ctx = canvas.getContext("2d")!;
    const img = new Image();
    const hatch = document.createElement("canvas");
    let size = 0, dpr = 1, frame = 0, loaded = false;
    let lens: { x: number; y: number } | null = null;

    const render = () => {
      frame = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(hatch, 0, 0, size, size);
      if (!lens) {
        tag.style.opacity = "0";
        return;
      }
      const { x, y } = lens;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, LENS_R, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = "#f4f2ec";
      ctx.fillRect(x - LENS_R, y - LENS_R, LENS_R * 2, LENS_R * 2);
      // Source square centred on the pointer, 1/ZOOM of the lens size, in image pixels.
      const k = img.naturalWidth / size;
      const sw = ((LENS_R * 2) / ZOOM) * k;
      ctx.drawImage(img, x * k - sw / 2, y * k - sw / 2, sw, sw, x - LENS_R, y - LENS_R, LENS_R * 2, LENS_R * 2);
      ctx.restore();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, LENS_R, 0, Math.PI * 2);
      // Four ticks on the ring, like a drafting reticle.
      for (const [ux, uy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        ctx.moveTo(x + ux * (LENS_R - 6), y + uy * (LENS_R - 6));
        ctx.lineTo(x + ux * (LENS_R + 8), y + uy * (LENS_R + 8));
      }
      ctx.stroke();
      // Tag sits up-right of the lens, or up-left when it would run past the edge.
      const right = x + LENS_R * 0.72;
      const tx = right + tag.offsetWidth > size ? x - LENS_R * 0.72 - tag.offsetWidth : right;
      tag.style.opacity = "1";
      tag.style.transform = `translate(${Math.max(0, tx)}px, ${Math.max(0, y - LENS_R * 0.95)}px)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const layout = () => {
      if (!loaded) return;
      size = wrap.clientWidth;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = hatch.width = Math.round(size * dpr);
      canvas.height = hatch.height = Math.round(size * dpr);
      const hctx = hatch.getContext("2d")!;
      hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const px = Math.round(size);
      drawHatch(hctx, darknessMap(img, px), px);
      schedule();
    };

    const point = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      lens = { x: e.clientX - r.left, y: e.clientY - r.top };
      schedule();
    };
    const leave = () => {
      lens = null;
      schedule();
    };
    // Touch only moves the lens while the finger is down; a vertical scroll cancels it.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || e.buttons) point(e);
    };

    img.onload = () => {
      loaded = true;
      layout();
      setReady(true);
    };
    img.src = src;
    const ro = new ResizeObserver(layout);
    ro.observe(wrap);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", point);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", point);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
    };
  }, [src]);

  return (
    <div ref={wrapRef} className="relative aspect-square w-full overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; shown until the drawing is ready */}
      <img
        src={src}
        alt={ready ? "" : alt}
        aria-hidden={ready || undefined}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover grayscale transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className={`absolute inset-0 h-full w-full cursor-crosshair touch-pan-y transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={tagRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 whitespace-nowrap border border-ink bg-bg px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink opacity-0 transition-opacity duration-200"
      >
        {lensLabel}
      </div>
    </div>
  );
}
