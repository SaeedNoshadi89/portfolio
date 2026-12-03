import Image from "next/image";
import { profile, sections, stats } from "@/data";
import { ArrowUpRight, Download, GitHub, LinkedIn, Mail, Mouse, Spark, StatIcon } from "@/components/ui/icons";
import Laptop from "./Laptop";
import styles from "./Hero.module.css";

const copy = sections.hero;

export default function Hero() {
  const socials = [
    { label: "GitHub", href: profile.links.github.url, icon: <GitHub /> },
    { label: "LinkedIn", href: profile.links.linkedin.url, icon: <LinkedIn /> },
    ...(profile.email ? [{ label: "Email", href: `mailto:${profile.email}`, icon: <Mail size={18} /> }] : []),
  ];

  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={`glass ${styles.card}`}>
          <div className={styles.copy}>
            <p className="chip">
              <Spark /> {copy.availableLabel}
            </p>
            <dl className={styles.availability}>
              {[
                { label: copy.employmentLabel, items: profile.availability.employment },
                { label: copy.workplaceLabel, items: profile.availability.workplace },
              ].map((group) => (
                <div key={group.label} className={styles.availRow}>
                  <dt>{group.label}</dt>
                  <dd>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
            <h1 className={styles.title}>
              <span className={styles.hi}>{copy.greeting}</span>
              <span className={styles.name}>
                {profile.name}
                <span className={styles.cursor} aria-hidden />
              </span>
            </h1>
            <p className={styles.role}>
              {profile.role.split(" | ").map((part, i) => (
                <span key={part} className={styles.rolePart}>
                  {i > 0 && <span className={styles.roleSep}> | </span>}
                  {part}
                </span>
              ))}
            </p>
            <ul className={styles.focus} aria-label="Focus areas">
              {profile.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className={styles.lead}>{profile.intro}</p>
            <div className={styles.cta}>
              <a href="#projects" className="btn btn--primary">
                {copy.primaryCta} <ArrowUpRight />
              </a>
              {profile.cv ? (
                <a href={profile.cv} download className="btn btn--outline">
                  {copy.cvCta} <Download />
                </a>
              ) : (
                <a href={profile.links.linkedin.url} target="_blank" rel="noreferrer" className="btn btn--outline">
                  {copy.linkedinCta} <ArrowUpRight />
                </a>
              )}
            </div>
            <a href="#skills" className={styles.scrollDown}>
              <Mouse wheelClassName={styles.wheel} /> {copy.scrollHint}
            </a>
          </div>

          <div className={styles.portraitWrap}>
            <div className={styles.portrait}>
              <div className={styles.portraitInner}>
                <Image
                  src={profile.photo.src}
                  alt={profile.name}
                  width={profile.photo.width}
                  height={profile.photo.height}
                  sizes="450px"
                  priority
                  className={styles.portraitImg}
                />
              </div>
            </div>
          </div>

          <div className={styles.side}>
            <ul className={`glass ${styles.stats}`}>
              {stats.map((s) => (
                <li key={s.label}>
                  <span className={styles.statIcon}>
                    <StatIcon name={s.icon} />
                  </span>
                  <span>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.socials}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...(s.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                  className={`glass ${styles.social}`}
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <Laptop className={styles.laptop} />
        </div>
      </div>
    </section>
  );
}
