// Icons for the hero stats panel, keyed by StatIconName.
import type { ReactElement } from "react";
import type { StatIconName } from "@/data";

const paths: Record<StatIconName, ReactElement> = {
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18" />
    </>
  ),
  code: <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />,
  badge: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7" />
    </>
  ),
  quote: (
    <>
      <path d="M4 5h16v11H10l-5 4v-4H4z" />
      <path d="M9 9.5v2M12 9.5v2M15 9.5v2" />
    </>
  ),
};

export function StatIcon({ name }: { name: StatIconName }) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}
