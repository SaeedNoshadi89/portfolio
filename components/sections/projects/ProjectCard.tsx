import type { Project } from "@/data";
import { ExternalLink, GitHub } from "@/components/ui/icons";
import ProjectPreview from "./ProjectPreview";
import styles from "./Projects.module.css";

const MAX_HIGHLIGHTS = 3;
const MAX_TAGS = 3;

function linkTitle(project: Project) {
  if (project.repo) return "Source code";
  if (project.live?.includes("play.google.com")) return "View on Google Play";
  return "View";
}

export default function ProjectCard({ project: p }: { project: Project }) {
  const href = p.repo ?? p.live;

  return (
    <article className={`glass ${styles.card}`}>
      <div className={styles.shot}>
        <ProjectPreview kind={p.preview} />
      </div>
      <div className={styles.body}>
        <div className={styles.title}>
          <h3>{p.name}</h3>
          {p.note && <span className={styles.note}>{p.note}</span>}
        </div>
        <p className={styles.tagline}>{p.tagline}</p>
        <p className={styles.desc}>{p.description}</p>
        <ul className={styles.highlights}>
          {p.highlights.slice(0, MAX_HIGHLIGHTS).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className={styles.foot}>
          <ul className="tags tags--sm" aria-label="Technologies">
            {p.tech.slice(0, MAX_TAGS).map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className={styles.link}
              aria-label={p.repo ? `${p.name} source code on GitHub` : `View ${p.name}`}
              title={linkTitle(p)}
            >
              {p.repo ? <GitHub size={16} /> : <ExternalLink />}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
