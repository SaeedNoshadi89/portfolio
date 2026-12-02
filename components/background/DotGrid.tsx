"use client";

import { useEffect, useRef } from "react";
import styles from "./Background.module.css";

const SPACING = 26; // px between dots
const BASE_ALPHA = 0.13;
const MOUSE_RADIUS = 170;

/** Full-screen animated dot grid: a slow diagonal light wave plus a glow that follows the pointer. */
export default function DotGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, w, h);

      // Ease the glow toward the pointer so it trails smoothly.
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;

      const cols = Math.ceil(w / SPACING) + 1;
      const rows = Math.ceil(h / SPACING) + 1;
      const offX = (w % SPACING) / 2;
      const offY = (h % SPACING) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let x = offX + c * SPACING;
          let y = offY + r * SPACING;

          // Diagonal wave travelling across the grid, with a second slower ripple.
          const wave = Math.sin((x + y) * 0.008 - t * 1.1) * 0.5 + 0.5;
          const ripple = Math.sin(Math.hypot(x - w * 0.7, y - h * 0.2) * 0.012 - t * 0.7) * 0.5 + 0.5;
          let intensity = Math.pow(wave, 6) * 0.55 + Math.pow(ripple, 8) * 0.35;

          // Pointer glow: brighten and gently push dots away.
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_RADIUS) {
            const f = 1 - dist / MOUSE_RADIUS;
            intensity += f * f * 0.9;
            const push = f * f * 7;
            x += (dx / (dist || 1)) * push;
            y += (dy / (dist || 1)) * push;
          }

          intensity = Math.min(intensity, 1);
          const alpha = BASE_ALPHA + intensity * 0.75;
          const radius = 1 + intensity * 1.2;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle =
            intensity > 0.05 ? `rgba(34, 211, 238, ${alpha})` : `rgba(120, 170, 185, ${BASE_ALPHA})`;
          ctx.fill();
        }
      }

      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      if (mouse.x < -1000) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
    };
    const onLeave = () => {
      mouse.tx = mouse.ty = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduceMotion) frame = requestAnimationFrame(draw);
    };
    const onResize = () => {
      resize();
      if (reduceMotion) draw(0);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className={styles.dots} aria-hidden />;
}
