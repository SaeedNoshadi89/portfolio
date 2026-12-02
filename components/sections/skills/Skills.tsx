import { sections, skillGroups, skillRows } from "@/data";
import Expandable from "@/components/ui/Expandable";
import { ArrowUpRight, TechIcon } from "@/components/ui/icons";
import SkillBar from "./SkillBar";
import styles from "./Skills.module.css";

const copy = sections.skills;

/** Server component: only the "View All" toggle and the animated bars run in the browser. */
export default function Skills() {
  const groups = (
    <div className={styles.groups}>
      {skillGroups.map((g) => (
        <div key={g.title} className={`glass ${styles.group}`}>
          <h3>{g.title}</h3>
          <p>{g.blurb}</p>
          <ul className="tags">
            {g.skills.map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="panel glass">
          <Expandable
            chip={copy.chip}
            title={copy.title}
            moreLabel={copy.more}
            lessLabel={copy.less}
            icon={<ArrowUpRight size={14} />}
            extra={groups}
          >
            {skillRows.map((row) => (
              <div key={row.title} className={`${styles.row} ${row.lead ? styles.lead : ""}`}>
                <h3 className={styles.rowTitle}>
                  {row.title}
                  {row.lead && <span className={styles.badge}>{copy.leadBadge}</span>}
                </h3>
                <ul className={styles.tiles}>
                  {row.skills.map((s, i) => (
                    <li key={s.name} className={`glass ${styles.tile}`}>
                      <TechIcon name={s.icon} />
                      <strong>{s.name}</strong>
                      <span className={styles.sub}>{s.sub}</span>
                      <SkillBar name={s.name} level={s.level} percent={s.percent} delay={i * 120} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Expandable>
        </div>
      </div>
    </section>
  );
}
