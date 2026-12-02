"use client";

import { useEffect, useRef } from "react";

const NODES = 42;
const LINKS_PER_NODE = 3;
const PULSES = 8;

/**
 * Rotating "neural sphere": nodes on a sphere linked to their nearest neighbours, with signals
 * travelling along the links. Drawing stops while the canvas is off screen or the tab is hidden.
 */
export default function NeuralSphere({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Evenly spread nodes on a unit sphere (Fibonacci lattice).
    const verts = Array.from({ length: NODES }, (_, i) => {
      const y = 1 - (i / (NODES - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(th) * r, y, Math.sin(th) * r];
    });
    const keys = new Set<string>();
    verts.forEach((a, i) => {
      verts
        .map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])] as const)
        .filter(([j]) => j !== i)
        .sort((x, y) => x[1] - y[1])
        .slice(0, LINKS_PER_NODE)
        .forEach(([j]) => keys.add(i < j ? `${i}-${j}` : `${j}-${i}`));
    });
    const edges = [...keys].map((k) => k.split("-").map(Number) as [number, number]);
    const pulses = Array.from({ length: PULSES }, () => ({ e: Math.floor(Math.random() * edges.length), t: Math.random() }));

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let size = 0;
    let last = 0;
    let onScreen = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const depth = (z: number) => 0.2 + (1 - (z + 1) / 2) * 0.8; // front = bright

    const draw = (time: number) => {
      const t = time / 1000;
      const dt = last ? Math.min(t - last, 0.05) : 0;
      last = t;
      const ay = t * 0.35;
      const ax = 0.35;
      const c = size / 2;
      const scale = size * 0.4;
      ctx.clearRect(0, 0, size, size);

      const pts = verts.map(([x, y, z]) => {
        const x1 = x * Math.cos(ay) - z * Math.sin(ay);
        const z1 = x * Math.sin(ay) + z * Math.cos(ay);
        const y1 = y * Math.cos(ax) - z1 * Math.sin(ax);
        const z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
        const k = 4 / (4 + z2);
        return { x: c + x1 * scale * k, y: c + y1 * scale * k, z: z2 };
      });

      ctx.lineCap = "round";
      ctx.shadowColor = "#22d3ee";
      for (const [i, j] of edges) {
        const a = depth((pts[i].z + pts[j].z) / 2) * 0.6;
        ctx.strokeStyle = `rgba(34, 211, 238, ${a})`;
        ctx.lineWidth = 0.5 + a;
        ctx.shadowBlur = 5 * a;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
      for (const p of pts) {
        const a = depth(p.z);
        ctx.fillStyle = `rgba(224, 251, 255, ${a})`;
        ctx.shadowBlur = 8 * a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 0.8 + a * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const pl of pulses) {
        pl.t += dt * 1.2;
        if (pl.t > 1) {
          pl.t = 0;
          pl.e = Math.floor(Math.random() * edges.length);
        }
        const [i, j] = edges[pl.e];
        ctx.fillStyle = "rgba(165, 243, 252, 1)";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(pts[i].x + (pts[j].x - pts[i].x) * pl.t, pts[i].y + (pts[j].y - pts[i].y) * pl.t, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      frame = requestAnimationFrame(draw);
    };
    const stop = () => cancelAnimationFrame(frame);
    const update = () => (onScreen && !document.hidden ? start() : stop());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", update);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
