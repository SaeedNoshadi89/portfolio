import { recommendationsUrl, sections, testimonials } from "@/data";
import { ArrowUpRight } from "@/components/ui/icons";
import styles from "./About.module.css";

const labels = sections.about.labels;

/** LinkedIn recommendations, with a link to read the full text. */
export default function Testimonials() {
  return (
    <>
      <h3 className="label">{labels.testimonials}</h3>
      <div className={styles.quotes}>
        {testimonials.map((t) => (
          <figure key={t.name} className={`glass ${styles.quote}`}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.title}</span>
              <span className={styles.relation}>{t.relation}</span>
              <a href={recommendationsUrl} target="_blank" rel="noreferrer" className={`text-link ${styles.readMore}`}>
                {labels.readOnLinkedIn} <ArrowUpRight size={13} />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
