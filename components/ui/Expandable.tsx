"use client";

import { useId, useState, type ReactNode } from "react";
import SectionHead from "./SectionHead";

type Props = {
  chip: string;
  title: ReactNode;
  moreLabel: string;
  lessLabel: string;
  /** Icon shown after the toggle label. */
  icon: ReactNode;
  /** Always visible content. */
  children: ReactNode;
  /** Extra content revealed by the toggle. */
  extra: ReactNode;
  /** When set, `children` and `extra` share one wrapper (e.g. a single grid). */
  bodyClassName?: string;
};

/**
 * Section heading with a "View all / Show less" toggle.
 * The only client-side part of a section: everything passed in is rendered on the server.
 */
export default function Expandable({ chip, title, moreLabel, lessLabel, icon, children, extra, bodyClassName }: Props) {
  const [open, setOpen] = useState(false);
  const extraId = useId();

  const toggle = (
    <button className="text-link" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={extraId}>
      {open ? lessLabel : moreLabel} {icon}
    </button>
  );

  // `display: contents` keeps the extra items in the parent grid while giving aria-controls a target.
  const revealed = (
    <div id={extraId} hidden={!open} style={{ display: open ? "contents" : undefined }}>
      {open && extra}
    </div>
  );

  return (
    <>
      <SectionHead chip={chip} title={title} action={toggle} />
      {bodyClassName ? (
        <div className={bodyClassName}>
          {children}
          {revealed}
        </div>
      ) : (
        <>
          {children}
          {revealed}
        </>
      )}
    </>
  );
}
