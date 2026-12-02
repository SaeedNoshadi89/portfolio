import type { ReactNode } from "react";
import type { PreviewKind } from "@/data";
import styles from "./Projects.module.css";

// Small illustrated "screenshots" for each project card.
export default function ProjectPreview({ kind }: { kind: PreviewKind }) {
  return (
    <svg className={styles.preview} viewBox="0 0 240 120" aria-hidden>
      <rect x="0" y="0" width="240" height="120" rx="6" fill="#050d13" />
      <rect x="0" y="0" width="240" height="14" rx="6" fill="#0b1922" />
      <circle cx="9" cy="7" r="2" fill="#ff5f57" />
      <circle cx="16" cy="7" r="2" fill="#febc2e" />
      <circle cx="23" cy="7" r="2" fill="#28c840" />
      {content[kind]}
    </svg>
  );
}

const line = (x: number, y: number, w: number, c = "#1e3a47") => <rect x={x} y={y} width={w} height="4" rx="2" fill={c} />;

const content: Record<PreviewKind, ReactNode> = {
  shield: (
    <g>
      <path d="M60 26 84 34v18c0 16-11 26-24 30-13-4-24-14-24-30V34z" fill="#22d3ee22" stroke="#22d3ee" strokeWidth="1.5" />
      <path d="m50 55 7 7 14-15" stroke="#22d3ee" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(110 ${28 + i * 20})`}>
          <rect width="110" height="14" rx="3" fill="#0b1922" stroke="#1e3a47" />
          <circle cx="8" cy="7" r="3" fill={i === 2 ? "#febc2e" : "#28c840"} />
          {line(16, 5, 40 + i * 8)}
          <text x="104" y="10" textAnchor="end" fontSize="6" fill={i === 2 ? "#febc2e" : "#22d3ee"} fontFamily="monospace">
            {i === 2 ? "approve?" : "allowed"}
          </text>
        </g>
      ))}
    </g>
  ),
  graph: <FlowMap />,
  terminal: (
    <g fontFamily="monospace" fontSize="7">
      <text x="10" y="28" fill="#22d3ee">$ agentmeter</text>
      {[["Claude Code · 5h", 0.62], ["Claude Code · week", 0.34], ["Codex · 5h", 0.81], ["OpenCode · budget", 0.45]].map(([t, v], i) => (
        <g key={i} transform={`translate(10 ${40 + i * 18})`}>
          <text y="0" fill="#8aa3ad">{t}</text>
          <rect x="110" y="-6" width="110" height="6" rx="3" fill="#0b1922" />
          <rect x="110" y="-6" width={110 * (v as number)} height="6" rx="3" fill={(v as number) > 0.75 ? "#febc2e" : "#22d3ee"} />
        </g>
      ))}
    </g>
  ),
  chat: (
    <g>
      <rect x="20" y="24" width="120" height="20" rx="8" fill="#0b1922" />
      {line(28, 32, 90)}
      <rect x="100" y="52" width="120" height="26" rx="8" fill="#22d3ee22" stroke="#22d3ee55" />
      {line(108, 58, 100, "#22d3ee88")}
      {line(108, 67, 70, "#22d3ee88")}
      <rect x="20" y="86" width="90" height="20" rx="8" fill="#0b1922" />
      {line(28, 94, 60)}
      <text x="216" y="100" textAnchor="end" fontSize="6" fill="#5d7580" fontFamily="monospace">RAG · 3 sources</text>
    </g>
  ),
  calendar: (
    <g>
      <text x="14" y="30" fontSize="8" fill="#cdeaf2" fontFamily="sans-serif">Azar 1405 · Dec 2026</text>
      {Array.from({ length: 21 }).map((_, i) => {
        const x = 14 + (i % 7) * 31;
        const y = 38 + Math.floor(i / 7) * 25;
        const hot = i === 4 || i === 11 || i === 16;
        return (
          <g key={i}>
            <rect x={x} y={y} width="27" height="21" rx="3" fill={hot ? "#22d3ee22" : "#0b1922"} stroke={hot ? "#22d3ee" : "none"} />
            <text x={x + 4} y={y + 8} fontSize="6" fill="#5d7580" fontFamily="sans-serif">{i + 1}</text>
          </g>
        );
      })}
    </g>
  ),
  rates: (
    <g>
      <polyline points="14,90 40,82 66,86 92,64 118,70 144,50 170,56 196,36 226,40" fill="none" stroke="#22d3ee" strokeWidth="2" />
      <polygon points="14,90 40,82 66,86 92,64 118,70 144,50 170,56 196,36 226,40 226,108 14,108" fill="#22d3ee14" />
      <text x="14" y="30" fontSize="8" fill="#cdeaf2" fontFamily="monospace">USD/IRR</text>
      <text x="226" y="30" textAnchor="end" fontSize="8" fill="#28c840" fontFamily="monospace">▲ live</text>
    </g>
  ),
  phone: (
    <g>
      <rect x="92" y="20" width="56" height="94" rx="9" fill="#0b1922" stroke="#22d3ee66" />
      <rect x="98" y="30" width="44" height="30" rx="4" fill="#22d3ee33" />
      {line(98, 66, 40)}
      {line(98, 74, 28)}
      <rect x="98" y="82" width="20" height="20" rx="3" fill="#1e3a47" />
      <rect x="122" y="82" width="20" height="20" rx="3" fill="#1e3a47" />
      <text x="30" y="60" fontSize="14" fontWeight="700" fill="#22d3ee" fontFamily="sans-serif">5M+</text>
      <text x="30" y="72" fontSize="6" fill="#8aa3ad" fontFamily="sans-serif">installs</text>
      <text x="170" y="60" fontSize="14" fontWeight="700" fill="#22d3ee" fontFamily="sans-serif">−30%</text>
      <text x="170" y="72" fontSize="6" fill="#8aa3ad" fontFamily="sans-serif">crashes</text>
    </g>
  ),
  drive: (
    <g fontFamily="ui-monospace, monospace">
      {/* road ahead, seen from the dashboard camera */}
      <rect x="0" y="14" width="240" height="30" fill="#071520" />
      <polygon points="104,44 136,44 230,120 10,120" fill="#0b1922" />
      <line x1="104" y1="44" x2="10" y2="120" stroke="#22d3ee" strokeOpacity=".5" />
      <line x1="136" y1="44" x2="230" y2="120" stroke="#22d3ee" strokeOpacity=".5" />
      <line x1="120" y1="46" x2="120" y2="120" stroke="#e6f1f5" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="6 6" />
      {/* detected car */}
      <rect x="111" y="56" width="18" height="11" rx="2" fill="#1e3a47" />
      <rect x="106" y="51" width="28" height="20" fill="none" stroke="#4ade80" strokeWidth="1" />
      <rect x="106" y="45" width="30" height="6" fill="#4ade80" />
      <text x="108" y="49.6" fontSize="4.5" fill="#052e16">car · 18 m</text>
      {/* HUD */}
      <text x="12" y="30" fontSize="11" fontWeight="700" fill="#22d3ee">62</text>
      <text x="12" y="37" fontSize="4.5" fill="#8aa3ad">km/h</text>
      <g transform="translate(160 22)">
        <rect width="70" height="13" rx="6.5" fill="#0b1922" stroke="#4ade8066" />
        <circle cx="8" cy="6.5" r="2.5" fill="#4ade80" />
        <text x="14" y="8.6" fontSize="5" fill="#bbf7d0">crash detect ON</text>
      </g>
      {/* sensor trace */}
      <polyline points="14,108 22,104 30,109 38,101 46,107 54,103 62,108" fill="none" stroke="#fbbf24" strokeWidth="1" />
      <text x="14" y="116" fontSize="4.3" fill="#8aa3ad">accel · gps · cam</text>
    </g>
  ),
};

/** FlowLens: a layered architecture map with typed edges (observed / inferred / unresolved). */
function FlowMap() {
  const mono = "ui-monospace, monospace";
  // Node boxes: x, y (top-left), label, layer colour.
  const nodes: [number, number, string, string][] = [
    [54, 34, "Checkout", "#a78bfa"],
    [100, 24, "POST /order", "#38bdf8"],
    [100, 54, "GET /status", "#38bdf8"],
    [148, 30, "Agent", "#22d3ee"],
    [148, 64, "refund()", "#22d3ee"],
    [196, 20, "LLM", "#f472b6"],
    [196, 46, "orders DB", "#34d399"],
    [196, 74, "payments", "#fbbf24"],
  ];
  const W = 38;
  const H = 12;
  const out = (i: number) => [nodes[i][0] + W, nodes[i][1] + H / 2];
  const inn = (i: number) => [nodes[i][0], nodes[i][1] + H / 2];
  const curve = (a: number, b: number) => {
    // Same column: straight line from the bottom of one box to the top of the next.
    if (nodes[a][0] === nodes[b][0]) {
      const x = nodes[a][0] + W / 2;
      return `M${x} ${nodes[a][1] + H} L${x} ${nodes[b][1]}`;
    }
    const [x1, y1] = out(a);
    const [x2, y2] = inn(b);
    const mx = (x1 + x2) / 2;
    return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
  };
  // [from, to, kind]: o = observed, i = inferred, u = unresolved
  const edges: [number, number, "o" | "i" | "u"][] = [
    [0, 1, "o"], [0, 2, "o"], [1, 3, "o"], [2, 6, "i"], [3, 5, "o"], [3, 6, "o"], [3, 4, "i"], [4, 7, "u"],
  ];
  const style = {
    o: { stroke: "#22d3ee", dash: undefined, op: 0.85 },
    i: { stroke: "#22d3ee", dash: "3 2", op: 0.6 },
    u: { stroke: "#fbbf24", dash: "1 2", op: 0.8 },
  };
  const live = `${curve(0, 1)} ${curve(1, 3).replace("M", "L")} ${curve(3, 5).replace("M", "L")}`;

  return (
    <g fontFamily="sans-serif">
      {/* file explorer */}
      <rect x="0" y="14" width="46" height="106" fill="#08141b" />
      <text x="5" y="24" fontSize="4.5" fill="#56707c" fontFamily={mono} letterSpacing=".4">EXPLORER</text>
      {["src/", "  ui/", "  api/", "  agents/", "  tools/", "  db/"].map((f, i) => (
        <g key={f}>
          {i === 3 && <rect x="2" y={28 + i * 9} width="42" height="8" rx="2" fill="#22d3ee22" />}
          <text x="5" y={33.5 + i * 9} fontSize="5" fill={i === 3 ? "#a5f3fc" : "#7d97a2"} fontFamily={mono} xmlSpace="preserve">{f}</text>
        </g>
      ))}

      {/* layer labels */}
      {[["UI", 54], ["API", 100], ["AGENTS", 148], ["DATA · EXT", 196]].map(([t, x]) => (
        <text key={t} x={x as number} y="18.5" fontSize="3.8" fill="#3e5866" fontFamily={mono} letterSpacing=".4">{t}</text>
      ))}

      {/* edges */}
      {edges.map(([a, b, k], i) => (
        <path key={i} d={curve(a, b)} fill="none" stroke={style[k].stroke} strokeWidth=".9" strokeDasharray={style[k].dash} opacity={style[k].op} />
      ))}

      {/* nodes */}
      {nodes.map(([x, y, label, c], i) => (
        <g key={label}>
          <rect x={x} y={y} width={W} height={H} rx="2.5" fill="#0b1922" stroke={i === 3 ? "#22d3ee" : "#1e3a47"} strokeWidth={i === 3 ? 0.9 : 0.6} />
          <rect x={x} y={y} width="2" height={H} rx="1" fill={c} />
          <text x={x + 5} y={y + 7.8} fontSize="5" fill="#dff6fb" fontFamily={mono}>{label}</text>
        </g>
      ))}

      {/* request travelling through the map */}
      <circle r="2" fill="#e0fbff">
        <animateMotion dur="3.2s" repeatCount="indefinite" path={live} />
      </circle>
      <circle r="4.5" fill="#22d3ee" opacity=".25">
        <animateMotion dur="3.2s" repeatCount="indefinite" path={live} />
      </circle>

      {/* evidence tooltip */}
      <g transform="translate(120 84)">
        <rect width="64" height="20" rx="3" fill="#0b1922" stroke="#22d3ee66" strokeWidth=".6" />
        <text x="4" y="8" fontSize="4.3" fill="#7d97a2" fontFamily={mono}>evidence</text>
        <text x="4" y="15.5" fontSize="4.8" fill="#a5f3fc" fontFamily={mono}>agents/refund.py:42</text>
      </g>

      {/* legend */}
      <g fontSize="4.3" fill="#7d97a2" fontFamily={mono}>
        <line x1="52" y1="112" x2="60" y2="112" stroke="#22d3ee" strokeWidth=".9" />
        <text x="62" y="113.5">observed</text>
        <line x1="88" y1="112" x2="96" y2="112" stroke="#22d3ee" strokeWidth=".9" strokeDasharray="3 2" />
        <text x="98" y="113.5">inferred</text>
        <line x1="124" y1="112" x2="132" y2="112" stroke="#fbbf24" strokeWidth=".9" strokeDasharray="1 2" />
        <text x="134" y="113.5">unresolved</text>
      </g>
    </g>
  );
}
