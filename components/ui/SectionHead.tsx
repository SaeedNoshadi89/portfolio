import type { ReactNode } from "react";
import { Spark } from "./icons";
import styles from "./SectionHead.module.css";

/** Chip + heading on the left, optional action (link or button) on the right. */
export default function SectionHead({ chip, title, action }: { chip: string; title: ReactNode; action?: ReactNode }) {
  return (
    <div className={styles.head}>
      <div>
        <p className="chip">
          <Spark /> {chip}
        </p>
        <h2 className={styles.title}>{title}</h2>
      </div>
      {action}
    </div>
  );
}
