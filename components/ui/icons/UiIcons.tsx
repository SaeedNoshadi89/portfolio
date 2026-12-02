// Small line icons used in buttons and links. All inherit `currentColor`.
import type { SVGProps } from "react";

type IconProps = { size?: number; className?: string };

const stroke = (size: number): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export const ArrowUpRight = ({ size = 16 }: IconProps) => (
  <svg {...stroke(size)}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowRight = ({ size = 16 }: IconProps) => (
  <svg {...stroke(size)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUp = ({ size = 16 }: IconProps) => (
  <svg {...stroke(size)}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
);
export const Send = ({ size = 16 }: IconProps) => (
  <svg {...stroke(size)}><path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7z" /></svg>
);
export const Download = ({ size = 16 }: IconProps) => (
  <svg {...stroke(size)}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);
export const ExternalLink = ({ size = 16 }: IconProps) => (
  <svg {...stroke(size)}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
);
export const Spark = ({ size = 12 }: IconProps) => (
  <svg {...stroke(size)}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>
);
export const Phone = ({ size = 16 }: IconProps) => (
  <svg {...stroke(size)}>
    <path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" />
  </svg>
);
export const Mail = ({ size = 16 }: IconProps) => (
  <svg {...stroke(size)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
/** Mouse outline; `wheelClassName` lets the caller animate the scroll wheel. */
export const Mouse = ({ size = 26, wheelClassName }: IconProps & { wheelClassName?: string }) => (
  <svg {...stroke(size)} strokeWidth={1.5}>
    <rect x="6" y="2.5" width="12" height="19" rx="6" />
    <path d="M12 6.5v3" className={wheelClassName} />
  </svg>
);
export const Seal = ({ size = 22 }: IconProps) => (
  <svg {...stroke(size)}>
    <circle cx="12" cy="9" r="5.5" />
    <path d="m9.5 9 1.8 1.8L14.8 7.3" />
    <path d="m8.5 13.8-1.5 7.2L12 18.5l5 2.5-1.5-7.2" />
  </svg>
);
export const Logo = ({ size = 22 }: IconProps) => (
  <svg {...stroke(size)} strokeWidth={2.2}>
    <path d="M15 4.5a8 8 0 1 0 4.5 7.5" />
    <path d="M9.5 9.5 7 12l2.5 2.5M14.5 9.5 17 12l-2.5 2.5" />
  </svg>
);

export const GitHub = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
  </svg>
);
export const LinkedIn = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />
  </svg>
);
