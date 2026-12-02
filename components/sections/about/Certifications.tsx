import { certifications, sections } from "@/data";
import { ArrowUpRight, Seal } from "@/components/ui/icons";
import styles from "./About.module.css";

const labels = sections.about.labels;

/** Certificates with a public link get a featured card; the rest a compact one. */
export default function Certifications() {
  const verified = certifications.filter((c) => c.url);
  const others = certifications.filter((c) => !c.url);

  return (
    <>
      <h3 className="label">{labels.certifications}</h3>
      <ul className={styles.featured}>
        {verified.map((c) => (
          <li key={c.name}>
            <a href={c.url} target="_blank" rel="noreferrer" className={`glass ${styles.certCard}`}>
              <div className={styles.certTop}>
                <span className={styles.seal} aria-hidden>
                  <Seal />
                </span>
                <span className={styles.kind}>{c.kind}</span>
              </div>
              <span className={styles.issuer}>{c.issuer}</span>
              <strong className={styles.certName}>{c.name}</strong>
              <span className={styles.certMeta}>
                {c.date}
                {c.detail && <> · {c.detail}</>}
              </span>
              <span className={styles.verify}>
                {labels.verify} <ArrowUpRight size={14} />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <ul className={styles.certs}>
        {others.map((c) => (
          <li key={c.name} className={`glass ${styles.cert}`}>
            <span className={styles.issuer}>{c.issuer}</span>
            <strong>{c.name}</strong>
            <span className={styles.date}>{c.date}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
