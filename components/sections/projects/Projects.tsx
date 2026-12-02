import { projects, sections } from "@/data";
import Expandable from "@/components/ui/Expandable";
import { ArrowRight } from "@/components/ui/icons";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

const copy = sections.projects;

/** Server component: all cards are rendered on the server; the toggle only reveals the rest. */
export default function Projects() {
  const first = projects.slice(0, copy.initialCount);
  const rest = projects.slice(copy.initialCount);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="panel glass">
          <Expandable
            chip={copy.chip}
            title={copy.title}
            moreLabel={`${copy.more} (${projects.length})`}
            lessLabel={copy.less}
            icon={<ArrowRight size={14} />}
            bodyClassName={styles.grid}
            extra={rest.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          >
            {first.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </Expandable>
        </div>
      </div>
    </section>
  );
}
