"use client";

import { useEffect, useState } from "react";
import { navSections, profile, sections, type SectionId } from "@/data";
import { Logo, Send } from "@/components/ui/icons";
import styles from "./Nav.module.css";

const [firstName, ...rest] = profile.name.split(" ");

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("home");

  // Highlight the section in the middle of the screen.
  useEffect(() => {
    // The last section can be too short to reach the observer's band.
    const atBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const observer = new IntersectionObserver(
      (entries) => {
        if (atBottom()) return setActive("contact");
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    const onScroll = () => {
      if (atBottom()) setActive("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <div className={`glass ${styles.bar}`}>
          <a href="#home" className={styles.logo} aria-label={`${profile.name}, home`}>
            <span className={styles.mark} aria-hidden>
              <Logo />
            </span>
            <span>
              <span className="cyan">{firstName}</span>
              {rest.join(" ")}
            </span>
          </a>

          <nav className={`${styles.links} ${open ? styles.open : ""}`} aria-label="Sections">
            {navSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={active === s.id ? styles.active : undefined}
                aria-current={active === s.id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {s.label}
              </a>
            ))}
          </nav>

          <button className={styles.burger} aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>

        <a href={profile.contactLink} target="_blank" rel="noreferrer" className={`btn btn--outline ${styles.cta}`}>
          {sections.contact.navCta} <Send />
        </a>
      </div>
    </header>
  );
}
