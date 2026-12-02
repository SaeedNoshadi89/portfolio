// Skill and technology logos, keyed by TechIconName. Adding a name to the type without
// drawing it here (or the other way round) is a TypeScript error.
import type { ReactElement } from "react";
import type { TechIconName } from "@/data";

const icons: Record<TechIconName, ReactElement> = {
  kotlin: (
    <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="kt" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#7f52ff" />
          <stop offset=".5" stopColor="#c711e1" />
          <stop offset="1" stopColor="#e44857" />
        </linearGradient>
      </defs>
      <path d="M2 2h20L12 12l10 10H2z" fill="url(#kt)" />
    </svg>
  ),
  compose: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 2 21 7v10l-9 5-9-5V7z" stroke="#3ddc84" strokeWidth="1.6" />
      <path d="M12 7.5 16.5 10v4.8L12 17.3l-4.5-2.5V10z" fill="#3ddc84" fillOpacity=".25" stroke="#3ddc84" strokeWidth="1.4" />
      <path d="M3 7l9 5 9-5M12 12v10" stroke="#3ddc84" strokeWidth="1" opacity=".6" />
    </svg>
  ),
  python: (
    <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden>
      <path d="M11.9 2C7 2 7.3 4.1 7.3 4.1v2.2h4.7V7H5.4S2 6.6 2 11.9c0 5.3 3 5.1 3 5.1h1.7v-2.5s-.1-3 2.9-3h4.9s2.8 0 2.8-2.7V4.6S17.7 2 11.9 2zM9.3 3.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="#3776ab" />
      <path d="M12.1 22c4.9 0 4.6-2.1 4.6-2.1v-2.2H12V17h6.6s3.4.4 3.4-4.9c0-5.3-3-5.1-3-5.1h-1.7v2.5s.1 3-2.9 3H9.5s-2.8 0-2.8 2.7v4.2S6.3 22 12.1 22zm2.6-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" fill="#ffd43b" />
    </svg>
  ),
  agents: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
      <rect x="6" y="7" width="12" height="10" rx="3" />
      <path d="M12 3v4M9.5 12h.01M14.5 12h.01M3 11v3M21 11v3" strokeWidth="2.2" />
      <path d="M9.5 20h5" />
    </svg>
  ),
  langgraph: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" aria-hidden>
      <circle cx="5" cy="6" r="2.5" fill="#a78bfa" fillOpacity=".3" />
      <circle cx="19" cy="6" r="2.5" fill="#a78bfa" fillOpacity=".3" />
      <circle cx="12" cy="18" r="2.5" fill="#a78bfa" fillOpacity=".3" />
      <path d="M7.5 6h9M6.3 8.2l4.4 7.6M17.7 8.2l-4.4 7.6" />
    </svg>
  ),
  rag: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
      <ellipse cx="10" cy="5.5" rx="6.5" ry="2.5" />
      <path d="M3.5 5.5v9c0 1.4 2.9 2.5 6.5 2.5M16.5 5.5V10M3.5 10c0 1.4 2.9 2.5 6.5 2.5" />
      <circle cx="17" cy="16" r="3.2" fill="#38bdf8" fillOpacity=".2" />
      <path d="m19.4 18.4 2.1 2.1" strokeWidth="2" />
    </svg>
  ),
  evals: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2.5 20 6v6c0 5-3.4 8.4-8 9.5-4.6-1.1-8-4.5-8-9.5V6z" fill="#34d399" fillOpacity=".15" />
      <path d="m8.5 12 2.5 2.5 4.5-5" strokeWidth="2" />
    </svg>
  ),
  prompt: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="4" width="19" height="16" rx="3" fill="#f472b6" fillOpacity=".12" />
      <path d="m7 10 3 2.5L7 15M12.5 15h4.5" strokeWidth="1.9" />
    </svg>
  ),
  mcp: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 3v4M15 3v4" strokeWidth="2" />
      <path d="M6 7h12v4a6 6 0 0 1-12 0z" fill="#fbbf24" fillOpacity=".15" />
      <path d="M12 17v4" strokeWidth="2" />
    </svg>
  ),
  kmp: (
    <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id="kmp" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#7f52ff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="12" height="12" rx="3" fill="url(#kmp)" opacity=".9" />
      <rect x="10" y="10" width="12" height="12" rx="3" fill="none" stroke="url(#kmp)" strokeWidth="1.6" />
    </svg>
  ),
  ts: (
    <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden>
      <rect x="1.5" y="1.5" width="21" height="21" rx="3" fill="#3178c6" />
      <text x="19.5" y="19" textAnchor="end" fontSize="10" fontWeight="700" fill="#fff" fontFamily="sans-serif">TS</text>
    </svg>
  ),
  automation: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="3" width="6" height="6" rx="1.5" fill="#22d3ee" fillOpacity=".18" />
      <rect x="15.5" y="3" width="6" height="6" rx="1.5" />
      <rect x="9" y="15" width="6" height="6" rx="1.5" fill="#22d3ee" fillOpacity=".18" />
      <path d="M8.5 6h7M18.5 9v3H12v3M5.5 9v3H12" />
    </svg>
  ),
  fde: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" fill="#fb923c" fillOpacity=".12" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="#fb923c" />
      <path d="M12 1.5V5M12 19v3.5M1.5 12H5M19 12h3.5" />
    </svg>
  ),
  product: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="#facc15" fillOpacity=".15" />
    </svg>
  ),
  solution: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#a78bfa" fillOpacity=".1" />
      <path d="M3 9h18M9 21V9" />
      <path d="M13 13h4M13 17h3" />
    </svg>
  ),
  rocket: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 4c3-1.5 5.5-1 6-1-.1.6.5 3-1 6l-6 6-5-5z" fill="#f472b6" fillOpacity=".15" />
      <path d="M8 10H4.5L7 7h4M14 16v3.5l3-2.5v-4M6.5 15.5C5 16 4 18 4 20c2 0 4-1 4.5-2.5" />
      <circle cx="15.5" cy="8.5" r="1.3" />
    </svg>
  ),
  team: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="9" cy="8" r="3.2" fill="#34d399" fillOpacity=".15" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.5 14c2.6.2 4.5 2.6 4.5 5.5" />
    </svg>
  ),
  mentor: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" fill="#38bdf8" fillOpacity=".15" />
      <path d="M6.5 11v4.5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2V11M21.5 9v5" />
    </svg>
  ),
  fastapi: (
    <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="#009688" />
      <path d="M13.2 4.5 7 13.4h4.6l-1 6.1 6.3-9.1h-4.7z" fill="#fff" />
    </svg>
  ),
  java: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" strokeLinecap="round" aria-hidden>
      <path d="M5 15.5h11.5v1.5a4 4 0 0 1-4 4h-3.5a4 4 0 0 1-4-4z" fill="#5382a1" fillOpacity=".3" stroke="#5382a1" strokeWidth="1.5" />
      <path d="M16.5 16h1.2a2 2 0 0 1 0 4h-1.6" stroke="#5382a1" strokeWidth="1.5" />
      <path d="M10 13c-1.5-1.8 1.8-3 .5-5.2M13 13c-1-1.3 1.2-2.4.4-4" stroke="#f89820" strokeWidth="1.6" />
      <path d="M11.5 6c.9-1.2.2-2.3-.3-3" stroke="#f89820" strokeWidth="1.6" />
    </svg>
  ),
  mobile: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="4" width="9" height="16" rx="2" stroke="#3ddc84" strokeWidth="1.5" fill="#3ddc84" fillOpacity=".12" />
      <rect x="12.5" y="2.5" width="9" height="17" rx="2.5" stroke="#cbd5e1" strokeWidth="1.5" fill="#cbd5e1" fillOpacity=".1" />
      <path d="M6 17h2M15.5 16.5h3" stroke="#e6f1f5" strokeWidth="1.5" />
    </svg>
  ),
  next: (
    <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#000" stroke="#ffffff33" />
      <path d="M9 16.5v-9l7.5 10.2M15 7.5v6" stroke="#fff" strokeWidth="1.6" fill="none" />
    </svg>
  ),
};

export function TechIcon({ name }: { name: TechIconName }) {
  return icons[name];
}
