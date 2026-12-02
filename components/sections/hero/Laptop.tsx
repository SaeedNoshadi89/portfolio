"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "@/components/hooks/useInView";
import NeuralSphere from "./NeuralSphere";
import { CODE, STEPS, TOTAL_CHARS } from "./laptopScript";
import styles from "./Laptop.module.css";

type StepState = "hidden" | "pending" | "done";

const TYPE_SPEED_MS = 28; // per 3 characters
const TRACE_TICK_MS = 700;
const HOLD_TICKS = 6; // approval pause + hold before the run repeats

/** Splits CODE into highlighted spans, showing only the first `chars` characters. */
function revealCode(chars: number): { lines: (ReactNode[] | null)[]; cursorLine: number } {
  let remaining = chars;
  let cursorLine = -1;
  const lines = CODE.map((line, li) => {
    if (remaining <= 0) return null;
    const out: ReactNode[] = [];
    for (const [kind, text] of line) {
      if (remaining <= 0) break;
      const part = text.slice(0, remaining);
      remaining -= part.length;
      out.push(
        <span key={out.length} className={styles[`tk-${kind}`]}>
          {part}
        </span>
      );
    }
    remaining -= 1; // newline
    cursorLine = li;
    return out;
  });
  return { lines, cursorLine };
}

/** Decorative laptop showing an IDE that types agent code and replays an agent run. */
export default function Laptop({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef);
  const [chars, setChars] = useState(0);
  const [tick, setTick] = useState(0); // agent-trace progress, counted once typing is done
  const [run, setRun] = useState(128);
  const typed = chars >= TOTAL_CHARS;

  // Type the code once, only while on screen. Reduced motion shows the finished state at once.
  useEffect(() => {
    if (typed || !inView) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(
      () => setChars((c) => (reduceMotion ? TOTAL_CHARS : Math.min(c + 3, TOTAL_CHARS))),
      reduceMotion ? 0 : TYPE_SPEED_MS
    );
    return () => clearInterval(id);
  }, [typed, inView]);

  // Replay the agent trace on a loop, only while on screen.
  useEffect(() => {
    if (!typed || !inView) return;
    const id = setTimeout(() => {
      if (tick >= STEPS.length + HOLD_TICKS) {
        setRun((r) => r + 1);
        setTick(0);
      } else setTick((t) => t + 1);
    }, tick === 0 ? 500 : TRACE_TICK_MS);
    return () => clearTimeout(id);
  }, [typed, tick, inView]);

  // Steps 0–2 appear one per tick; the refund step (2) waits one extra tick for "approval".
  const traceTick = typed ? tick : -1;
  const stepState = (i: number): StepState => {
    const shownAt = i <= 2 ? i + 1 : i + 2;
    if (traceTick < shownAt) return "hidden";
    if (i === 2 && traceTick === shownAt) return "pending";
    return "done";
  };
  const finished = stepState(STEPS.length - 1) === "done";

  const { lines, cursorLine } = revealCode(chars);
  const typing = !typed;

  return (
    <div ref={rootRef} className={`${styles.root} ${className}`} aria-hidden>
      <div className={styles.lid}>
        <span className={styles.cam} />
        <div className={styles.ide}>
          <div className={styles.bar}>
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={`${styles.tab} ${styles.tabActive}`}>agent.py</span>
            <span className={styles.tab}>evals.py</span>
            <span className={styles.tab}>graph.yaml</span>
            <span className={styles.live}>
              <b /> LIVE
            </span>
          </div>

          <div className={styles.main}>
            <div className={styles.editor}>
              <pre className={styles.code}>
                {CODE.map((_, li) => (
                  <div key={li} className={`${styles.line} ${li === cursorLine && typing ? styles.current : ""}`}>
                    <span className={styles.ln}>{li + 1}</span>
                    {lines[li]}
                    {li === cursorLine && <span className={styles.caret} />}
                  </div>
                ))}
              </pre>
              <div className={styles.term}>
                <div>
                  <span className={styles["tk-m"]}>$</span> python agent.py
                </div>
                {traceTick >= 1 && <div className={styles["tk-m"]}>▸ run #{run} · 2 tools · guardrails on</div>}
                {finished && <div className={styles.ok}>✓ resolved in 1.2s · cost $0.004 · eval 0.96</div>}
              </div>
            </div>

            <aside className={styles.panel}>
              <div className={styles.panelHead}>
                <span>AGENT RUN</span>
                <span className={styles["tk-m"]}>#{run}</span>
              </div>
              <NeuralSphere className={styles.core} />
              <ol className={styles.trace}>
                {STEPS.map((s, i) => {
                  const st = stepState(i);
                  return (
                    <li key={s.label} className={`${styles.step} ${styles[st]}`}>
                      <span className={styles.stepDot} />
                      <span className={styles.stepLabel}>{s.label}</span>
                      <span className={styles.stepDetail}>{st === "pending" ? s.pending : s.detail}</span>
                    </li>
                  );
                })}
              </ol>
            </aside>
          </div>

          <div className={styles.status}>
            <span>⎇ main</span>
            <span>Python 3.12</span>
            <span className={finished ? styles.ok : undefined}>{finished ? "✓ evals 42/42" : "● running"}</span>
            <span className={styles.statusRight}>UTF-8 · LF</span>
          </div>
          <span className={styles.glare} />
        </div>
      </div>
      <div className={styles.hinge} />
      <div className={styles.deck}>
        <span className={styles.notch} />
      </div>
    </div>
  );
}
