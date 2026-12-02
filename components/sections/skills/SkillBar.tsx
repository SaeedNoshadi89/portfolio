"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Skills.module.css";

const DURATION = 1400; // ms for the fill and count-up

/** Level + percentage row and a progress bar that fills and counts up when scrolled into view. */
export default function SkillBar({
  name,
  level,
  percent,
  delay = 0,
}: {
  name: string;
  level: string;
  percent: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(0);

  // Start once the bar is on screen. With reduced motion, jump straight to the final value.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setActive(true);
        if (reduceMotion) setCount(percent);
        io.disconnect();
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [percent]);

  // Count the number up in step with the bar's ease-out fill.
  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now + delay;
      const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * percent));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, percent, delay]);

  return (
    <div ref={ref} className={active ? styles.active : undefined}>
      <div className={styles.meta}>
        <span>{level}</span>
        <span className={styles.value}>{count}%</span>
      </div>
      <div
        className={styles.bar}
        role="meter"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${name} proficiency`}
      >
        <span
          className={styles.fill}
          style={{
            width: active ? `${percent}%` : "0%",
            transitionDelay: `${delay}ms`,
            transitionDuration: `${DURATION}ms`,
          }}
        />
      </div>
    </div>
  );
}
