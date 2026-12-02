import { about, experience, sections } from "@/data";
import SectionHead from "@/components/ui/SectionHead";
import Certifications from "./Certifications";
import Testimonials from "./Testimonials";
import styles from "./About.module.css";

const copy = sections.about;

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="panel glass">
          <SectionHead
            chip={copy.chip}
            title={
              <>
                {copy.title} <span className="cyan">{copy.titleAccent}</span>
              </>
            }
          />

          <div className={styles.grid}>
            <div className={styles.text}>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}

              <h3 className="label">{copy.labels.interests}</h3>
              <ul className={styles.interests}>
                {about.interests.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>

              <h3 className="label">{copy.labels.languages}</h3>
              <ul className={styles.languages}>
                {about.languages.map((l) => (
                  <li key={l.name} className={`glass ${styles.language}`}>
                    <strong>{l.name}</strong>
                    <span>{l.level}</span>
                  </li>
                ))}
              </ul>

              <h3 className="label">{copy.labels.journey}</h3>
              <ol className={styles.path}>
                {about.journey.map((j) => (
                  <li key={j.year}>
                    <span className={styles.year}>{j.year}</span>
                    <strong>{j.title}</strong>
                  </li>
                ))}
              </ol>
            </div>

            <div className={styles.side}>
              <h3 className="label">{copy.labels.experience}</h3>
              <ol className={styles.timeline}>
                {experience.map((e) => (
                  <li key={e.company + e.period} className={styles.job}>
                    <div className={styles.jobHead}>
                      <strong>{e.role}</strong>
                      <span className={styles.period}>{e.period}</span>
                    </div>
                    <span className={styles.company}>
                      {e.company} · {e.place}
                    </span>
                    <p>{e.points[0]}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <Certifications />
          <Testimonials />
        </div>
      </div>
    </section>
  );
}
